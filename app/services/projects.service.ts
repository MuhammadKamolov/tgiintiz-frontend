import { PROJECT_CATEGORY_TAB } from '~/constants/projects';
import { getLocalized } from '~/constants/translations';
import type { LangKey } from '~/context/language-context';
import { apiFetch } from '~/lib/api-client';
import type { ProjectItem, ProjectServiceItem } from '~/types/project';

export interface ProjectServiceCardDto {
  id: number;
  lang: string;
  slug: string;
  title: string;
  short_desc: string;
  image_url: string;
  created_at: string;
}

export interface ProjectDto {
  id: number;
  lang: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  completed_year: number | null;
  short_desc: string;
  full_desc: string;
  image_url: string;
  images: string[];
  is_active: boolean;
  client: string;
  created_at: string;
  services: ProjectServiceCardDto[];
}

export interface ListProjectsParams {
  lang: LangKey;
  page?: number;
  pageSize?: number;
  serviceId?: number;
  signal?: AbortSignal;
}

const FALLBACK_PROJECT_IMAGE =
  '/images/projects/main-project-images/main-image-project-1.webp';

function toLangKey(lang: string): LangKey {
  if (lang === 'ru' || lang === 'tj' || lang === 'en') {
    return lang;
  }
  return 'ru';
}

function normalizeAssetUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://')
  ) {
    return trimmed;
  }
  return `/${trimmed}`;
}

function resolveCategoryLabel(rawCategory: string, lang: LangKey): string {
  const normalized = rawCategory.trim().toLowerCase();
  const matchedTab = PROJECT_CATEGORY_TAB.find(
    (tab) => tab.value !== 'all' && tab.value === normalized
  );

  if (matchedTab) {
    return getLocalized(matchedTab.label, lang);
  }

  return rawCategory.trim();
}

function mapServiceCardDto(dto: ProjectServiceCardDto): ProjectServiceItem {
  return {
    id: dto.id,
    lang: toLangKey(dto.lang),
    slug: dto.slug,
    title: dto.title.trim(),
    shortDescription: dto.short_desc.trim(),
    imageUrl: normalizeAssetUrl(dto.image_url),
  };
}

export function mapProjectDtoToItem(dto: ProjectDto): ProjectItem {
  const lang = toLangKey(dto.lang);
  const coverUrl = normalizeAssetUrl(dto.image_url);
  const extraImages = (dto.images ?? []).map(normalizeAssetUrl).filter(Boolean);

  const allImages = Array.from(
    new Set([coverUrl, ...extraImages].filter(Boolean))
  );
  const imageUrl = allImages[0] ?? FALLBACK_PROJECT_IMAGE;
  const images = allImages.length > 0 ? allImages : [FALLBACK_PROJECT_IMAGE];

  const shortDescription = dto.short_desc.trim();
  const fullDescription = dto.full_desc.trim() || shortDescription;

  return {
    id: dto.id,
    lang,
    slug: dto.slug,
    title: dto.title.trim(),
    category: dto.category.trim().toLowerCase(),
    categoryLabel: resolveCategoryLabel(dto.category, lang),
    location: dto.location.trim(),
    completedYear: dto.completed_year,
    shortDescription,
    fullDescription,
    imageUrl,
    images,
    client: dto.client.trim(),
    createdAt: dto.created_at,
    services: (dto.services ?? []).map(mapServiceCardDto),
  };
}

export async function getProjects({
  lang,
  page = 1,
  pageSize = 100,
  serviceId,
  signal,
}: ListProjectsParams): Promise<ProjectItem[]> {
  const query = new URLSearchParams({ lang });

  if (serviceId !== undefined) {
    query.set('service_id', String(serviceId));
  } else {
    query.set('page', String(page));
    query.set('page_size', String(pageSize));
  }

  const dtos = await apiFetch<ProjectDto[]>(`/projects?${query.toString()}`, {
    signal,
  });

  return dtos.map(mapProjectDtoToItem);
}

export async function getProjectBySlug(
  slug: string,
  lang: LangKey,
  options?: { signal?: AbortSignal }
): Promise<ProjectItem> {
  const query = new URLSearchParams({ lang });
  const encodedSlug = encodeURIComponent(slug.trim());

  const dto = await apiFetch<ProjectDto>(
    `/projects/${encodedSlug}?${query.toString()}`,
    { signal: options?.signal }
  );

  return mapProjectDtoToItem(dto);
}