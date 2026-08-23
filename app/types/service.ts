export type ServiceCategory =
  | 'all'
  | 'geology'
  | 'geodesy'
  | 'hydrogeology'
  | 'seismic'
  | 'lab'
  | 'ecology'
  | 'hydrometeorology';

export type ServiceCategoryTab = {
  id: string;
  label: string;
  value: ServiceCategory;
};

export type NormativeItem = {
  code: string;
  title: string;
};

export type EquipmentDetail = {
  name: string;
  spec: string;
};

export type WorkflowStep = {
  step: string;
  title: string;
  description: string;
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
  normativeBase?: NormativeItem[];
  equipment?: EquipmentDetail[];
  workflow?: WorkflowStep[];
};