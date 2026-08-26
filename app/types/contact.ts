import type { LocalizedText } from '~/constants/translations';

export type DepartmentContact = {
  id: number;
  title: LocalizedText;
  position: LocalizedText;
  head: LocalizedText;
  phone: string;
  email: string;
  schedule: LocalizedText;
};

export type RequisiteItem = {
  label: LocalizedText;
  value: LocalizedText;
};
