export type ProjectCategory =
  'all' | 'roads' | 'bridges' | 'buildings' | 'industry' | 'energy' | 'mining' | 'water';
export type ProjectStatus = 'completed' | 'in_progress';

export type ProjectCategoryTab = {
  id: number;
  label: string;
  value: ProjectCategory;
};

export type GeologicalLayer = {
  id: number;
  layer: string;
  depth: string;
  soilType: string;
};

export type ProjectItem = {
  id: number;
  slug: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: number;
  client: string;
  title: string;
  location: string;
  fullDescription?: string;
  imageUrl: string;
  images?: string[];
  status?: ProjectStatus;
  statusLabel: string;
  workScope?: string[];
  geologicalSection?: GeologicalLayer[];
};
