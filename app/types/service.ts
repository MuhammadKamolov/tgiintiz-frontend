import type { LocalizedText } from '~/constants/translations';
import type { LangKey } from '~/context/language-context';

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
  title: string;
};

export type EquipmentDetail = {
  name: string;
  spec: string;
};

export type ServiceItem = {
  id: number;
  lang: LangKey;
  slug: string;
  number: string;
  category: ServiceCategory;
  categoryLabel: string;
  title: string;
  description: string;
  fullDescription?: string;
  imageUrl: string;
  normativeBase?: NormativeItem[];
  equipment?: EquipmentDetail[];
};