import { SERVICE_CATEGORY_TAB } from '~/constants/services';
import { getLocalized } from '~/constants/translations';
import type { LangKey } from '~/context/language-context';
import { apiFetch } from '~/lib/api-client';
import type {
  EquipmentDetail,
  NormativeItem,
  ServiceCategory,
  ServiceItem,
} from '~/types/service';

export interface ServiceCardDto {
  id: number;
  lang: string;
  slug: string;
  title: string;
  short_desc: string;
  image_url: string;
  created_at: string;
}

export interface ServiceDetailDto extends ServiceCardDto {
  full_desc: string;
  standards: unknown;
  equipment: unknown;
  is_active: boolean;
}

export interface ListServicesParams {
  lang: LangKey;
  signal?: AbortSignal;
}

const FALLBACK_SERVICE_IMAGE = '/images/services/geologiya-services-main.webp';

const KNOWN_CATEGORIES = new Set<ServiceCategory>([
  'geology',
  'geodesy',
  'hydrogeology',
  'seismic',
  'lab',
  'ecology',
  'hydrometeorology',
]);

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

function parseJsonArray(raw: unknown): unknown[] {
  if (Array.isArray(raw)) {
    return raw;
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    try {
      const parsed: unknown = JSON.parse(trimmed);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
}

function parseStandards(raw: unknown): NormativeItem[] | undefined {
  const items = parseJsonArray(raw)
    .map((entry): NormativeItem | null => {
      if (!entry || typeof entry !== 'object') return null;
      const record = entry as Record<string, unknown>;
      const code = typeof record.code === 'string' ? record.code.trim() : '';
      const title = typeof record.title === 'string' ? record.title.trim() : '';
      if (!code || !title) return null;
      return { code, title };
    })
    .filter((item): item is NormativeItem => item !== null);

  return items.length > 0 ? items : undefined;
}

function parseEquipment(raw: unknown): EquipmentDetail[] | undefined {
  const items = parseJsonArray(raw)
    .map((entry): EquipmentDetail | null => {
      if (!entry || typeof entry !== 'object') return null;
      const record = entry as Record<string, unknown>;
      const name = typeof record.name === 'string' ? record.name.trim() : '';
      const spec = typeof record.spec === 'string' ? record.spec.trim() : '';
      if (!name && !spec) return null;
      return { name, spec };
    })
    .filter((item): item is EquipmentDetail => item !== null);

  return items.length > 0 ? items : undefined;
}

function resolveCategory(slug: string, lang: LangKey): {
  category: ServiceCategory;
  categoryLabel: string;
} {
  const normalized = slug.trim().toLowerCase() as ServiceCategory;
  if (KNOWN_CATEGORIES.has(normalized)) {
    const tab = SERVICE_CATEGORY_TAB.find((t) => t.value === normalized);
    return {
      category: normalized,
      categoryLabel: tab ? getLocalized(tab.label, lang) : normalized,
    };
  }

  return {
    category: 'geology',
    categoryLabel: '',
  };
}

function formatIndexNumber(index: number, total: number): string {
  const current = String(index + 1).padStart(2, '0');
  const count = String(Math.max(total, index + 1)).padStart(2, '0');
  return `${current} / ${count}`;
}

export function mapServiceCardDtoToItem(
  dto: ServiceCardDto,
  index = 0,
  total = 1
): ServiceItem {
  const lang = toLangKey(dto.lang);
  const { category, categoryLabel } = resolveCategory(dto.slug, lang);

  return {
    id: dto.id,
    lang,
    slug: dto.slug,
    number: formatIndexNumber(index, total),
    category,
    categoryLabel,
    title: dto.title.trim(),
    description: dto.short_desc.trim(),
    imageUrl: normalizeAssetUrl(dto.image_url) || FALLBACK_SERVICE_IMAGE,
  };
}

export function mapServiceDetailDtoToItem(dto: ServiceDetailDto): ServiceItem {
  const base = mapServiceCardDtoToItem(dto);
  const fullDesc = dto.full_desc.trim();

  return {
    ...base,
    fullDescription: fullDesc || base.description,
    normativeBase: parseStandards(dto.standards),
    equipment: parseEquipment(dto.equipment),
  };
}

export async function getServices({
  lang,
  signal,
}: ListServicesParams): Promise<ServiceItem[]> {
  const query = new URLSearchParams({ lang });
  const dtos = await apiFetch<ServiceCardDto[]>(`/services?${query.toString()}`, {
    signal,
  });

  return dtos.map((dto, idx) => mapServiceCardDtoToItem(dto, idx, dtos.length));
}

export async function getServiceBySlug(
  slug: string,
  lang: LangKey,
  options?: { signal?: AbortSignal }
): Promise<ServiceItem> {
  const query = new URLSearchParams({ lang });
  const encodedSlug = encodeURIComponent(slug.trim());

  const dto = await apiFetch<ServiceDetailDto>(
    `/services/${encodedSlug}?${query.toString()}`,
    { signal: options?.signal }
  );

  return mapServiceDetailDtoToItem(dto);
}