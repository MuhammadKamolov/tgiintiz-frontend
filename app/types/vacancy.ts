import type { LocalizedText } from '~/constants/translations';

export type VacancyItem = {
  id: number;
  title: LocalizedText;
  department: LocalizedText;
  type: LocalizedText;
  experience: LocalizedText;
  salary: LocalizedText;
  responsibilities: LocalizedText[];
  requirements: LocalizedText[];
  conditions: LocalizedText[];
};
