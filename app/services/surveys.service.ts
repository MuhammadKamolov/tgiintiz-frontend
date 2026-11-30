import { apiFetch } from '~/lib/api-client';
import type {
  CreateSurveyPayload,
  SubmitFullSurveyInput,
  SubmitFullSurveyResult,
  SurveyAttachmentItem,
  SurveyRequestItem,
  SurveyServiceSummary,
  SurveyStatus,
} from '~/types/survey';

export const MAX_ATTACHMENT_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB (maxUploadBytes в Go)

interface SurveyResponseDto {
  id: number;
  title: string;
  location: string;
  description: string;
  status: string;
  created_at: string;
}

interface RequestAttachmentDto {
  id: number;
  request_id: number;
  file_name: string;
  file_url: string;
  file_size: number;
  created_at: string;
}

interface SurveyServiceCardDto {
  id: number;
  lang: string;
  slug: string;
  title: string;
  short_desc: string;
  image_url: string;
  created_at: string;
}

const VALID_STATUSES = new Set<SurveyStatus>(['pending', 'in_progress', 'approved', 'rejected']);

function toSurveyStatus(raw: string): SurveyStatus {
  const normalized = raw.trim().toLowerCase() as SurveyStatus;
  return VALID_STATUSES.has(normalized) ? normalized : 'pending';
}

export function mapSurveyDtoToItem(dto: SurveyResponseDto): SurveyRequestItem {
  return {
    id: dto.id,
    title: dto.title.trim(),
    location: dto.location.trim(),
    description: dto.description.trim(),
    status: toSurveyStatus(dto.status),
    createdAt: dto.created_at,
  };
}

export function mapAttachmentDtoToItem(dto: RequestAttachmentDto): SurveyAttachmentItem {
  return {
    id: dto.id,
    requestId: dto.request_id,
    fileName: dto.file_name,
    fileUrl: dto.file_url,
    fileSize: dto.file_size,
    createdAt: dto.created_at,
  };
}

function mapSurveyServiceDto(dto: SurveyServiceCardDto): SurveyServiceSummary {
  return {
    id: dto.id,
    slug: dto.slug,
    title: dto.title.trim(),
    shortDescription: dto.short_desc.trim(),
    imageUrl: dto.image_url.trim(),
  };
}

export async function createSurvey(payload: CreateSurveyPayload): Promise<SurveyRequestItem> {
  const dto = await apiFetch<SurveyResponseDto>('/surveys', {
    method: 'POST',
    body: JSON.stringify({
      title: payload.title.trim(),
      location: payload.location?.trim() || '',
      description: payload.description?.trim() || '',
    }),
  });

  return mapSurveyDtoToItem(dto);
}

export async function getMySurveys(params?: {
  page?: number;
  pageSize?: number;
  signal?: AbortSignal;
}): Promise<SurveyRequestItem[]> {
  const query = new URLSearchParams({
    page: String(params?.page ?? 1),
    page_size: String(params?.pageSize ?? 20),
  });

  const dtos = await apiFetch<SurveyResponseDto[]>(`/surveys?${query.toString()}`, {
    signal: params?.signal,
  });

  return dtos.map(mapSurveyDtoToItem);
}

export async function getSurveyById(
  requestId: number,
  options?: { signal?: AbortSignal },
): Promise<SurveyRequestItem> {
  const dto = await apiFetch<SurveyResponseDto>(`/surveys/${requestId}`, {
    signal: options?.signal,
  });

  return mapSurveyDtoToItem(dto);
}

export async function addServiceToSurvey(requestId: number, serviceId: number): Promise<void> {
  await apiFetch<void>(`/surveys/${requestId}/services`, {
    method: 'POST',
    body: JSON.stringify({ service_id: serviceId }),
  });
}

export async function getSurveyServices(
  requestId: number,
  options?: { signal?: AbortSignal },
): Promise<SurveyServiceSummary[]> {
  const dtos = await apiFetch<SurveyServiceCardDto[]>(`/surveys/${requestId}/services`, {
    signal: options?.signal,
  });

  return dtos.map(mapSurveyServiceDto);
}

export async function uploadSurveyAttachment(
  requestId: number,
  file: File,
): Promise<SurveyAttachmentItem> {
  if (file.size > MAX_ATTACHMENT_SIZE_BYTES) {
    throw new Error(`Файл «${file.name}» превышает лимит 10 МБ`);
  }

  const formData = new FormData();
  formData.append('file', file);

  const dto = await apiFetch<RequestAttachmentDto>(`/surveys/${requestId}/attachments`, {
    method: 'POST',
    body: formData,
  });

  return mapAttachmentDtoToItem(dto);
}

export async function getSurveyAttachments(
  requestId: number,
  options?: { signal?: AbortSignal },
): Promise<SurveyAttachmentItem[]> {
  const dtos = await apiFetch<RequestAttachmentDto[]>(`/surveys/${requestId}/attachments`, {
    signal: options?.signal,
  });

  return dtos.map(mapAttachmentDtoToItem);
}

export async function deleteSurveyAttachment(attachmentId: number): Promise<void> {
  await apiFetch<void>(`/attachments/${attachmentId}`, {
    method: 'DELETE',
  });
}

export async function submitFullSurveyRequest(
  input: SubmitFullSurveyInput,
): Promise<SubmitFullSurveyResult> {
  const survey = await createSurvey({
    title: input.title,
    location: input.location,
    description: input.description,
  });

  const uniqueServiceIds = Array.from(new Set(input.serviceIds ?? []));
  if (uniqueServiceIds.length > 0) {
    await Promise.all(
      uniqueServiceIds.map((serviceId) => addServiceToSurvey(survey.id, serviceId)),
    );
  }

  const attachments: SurveyAttachmentItem[] = [];
  const failedFiles: { fileName: string; reason: string }[] = [];

  await Promise.all(
    (input.files ?? []).map(async (file) => {
      try {
        const uploaded = await uploadSurveyAttachment(survey.id, file);
        attachments.push(uploaded);
      } catch (err: unknown) {
        failedFiles.push({
          fileName: file.name,
          reason: err instanceof Error ? err.message : 'Ошибка загрузки файла',
        });
      }
    }),
  );

  return {
    survey,
    attachments,
    failedFiles,
  };
}
