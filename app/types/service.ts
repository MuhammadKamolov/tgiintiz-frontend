import type { LocalizedText } from "~/constants/translations";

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
  id: number;
  label: LocalizedText;
  value: ServiceCategory;
};

export type NormativeItem = {
  code: string;
  title: LocalizedText;
};

export type EquipmentDetail = {
  name: LocalizedText;
  spec: LocalizedText;
};

export type WorkflowStep = {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
};

export type ServiceItem = {
  id: number;
  number: string;
  category: ServiceCategory;
  categoryLabel: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  fullDescription?: LocalizedText;
  imageUrl: string;
  normativeBase?: NormativeItem[];
  equipment?: EquipmentDetail[];
  workflow?: WorkflowStep[];
};