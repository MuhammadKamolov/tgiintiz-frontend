import type { LocalizedText } from "~/constants/translations";

export type ProjectCategory =
  'all' | 'roads' | 'bridges' | 'buildings' | 'industry' | 'energy' | 'mining' | 'water';
export type ProjectStatus = 'completed' | 'in_progress';

export type ProjectCategoryTab = {
  id: number;
  label: LocalizedText;
  value: ProjectCategory;
};

export type GeologicalLayer = {
  id: number;
  layer: LocalizedText;
  depth: string;
  soilType: LocalizedText;
};

export type ProjectItem = {
  id: number;
  slug: string;
  category: ProjectCategory;
  categoryLabel: LocalizedText;
  year: number;
  client: LocalizedText;
  title: LocalizedText;
  location: LocalizedText;
  fullDescription?: LocalizedText;
  imageUrl: string;
  images?: string[];
  status?: ProjectStatus;
  statusLabel: LocalizedText;
  workScope?: LocalizedText[];
  geologicalSection?: GeologicalLayer[];
};
