import type { LocalizedText } from '~/constants/translations';
import type { LangKey } from '~/context/language-context';

export type ProjectCategory =
  | 'all'
  | 'roads'
  | 'bridges'
  | 'buildings'
  | 'industry'
  | 'energy'
  | 'mining'
  | 'water';

export type ProjectCategoryTab = {
  id: number;
  label: LocalizedText;
  value: ProjectCategory;
};

export interface ProjectServiceItem {
  id: number;
  lang: LangKey;
  slug: string;
  title: string;
  shortDescription: string;
  imageUrl: string;
}

export interface ProjectItem {
  id: number;
  lang: LangKey;
  slug: string;
  title: string;
  category: string;
  categoryLabel: string;
  location: string;
  completedYear: number | null;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  images: string[];
  client: string;
  createdAt: string;
  services: ProjectServiceItem[];
}