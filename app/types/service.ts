export type ServiceCategory = 'all' | 'geology' | 'geodesy' | 'ecology' | 'lab';

export type ServiceCategoryTab = {
  id: string;
  label: string;
  value: ServiceCategory;
};

export type ServiceItem = {
  id: number;
  number: string;
  category: ServiceCategory;
  categoryLabel: string;
  title: string;
  description: string;
  fullDescription?: string;
  imageUrl: string;
};
