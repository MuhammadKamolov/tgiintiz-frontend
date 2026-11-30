import type { LocalizedText } from '~/constants/translations';
import type { ProjectCategoryTab } from '~/types/project';

export const PROJECT_IN_PROGRESS_LABEL: LocalizedText = {
  ru: 'В работе',
  tj: 'Дар ҷараён',
  en: 'In progress',
};

export const PROJECT_CATEGORY_TAB: ProjectCategoryTab[] = [
  { id: 1, label: { ru: 'Все объекты', tj: 'Ҳамаи объектҳо', en: 'All projects' }, value: 'all' },
  {
    id: 2,
    label: { ru: 'Дороги и транспорт', tj: 'Роҳҳо ва нақлиёт', en: 'Roads & transport' },
    value: 'roads',
  },
  {
    id: 3,
    label: {
      ru: 'Гидросооружения и мосты',
      tj: 'Иншооти гидрокӯҳӣ ва пулҳо',
      en: 'Hydraulic & bridges',
    },
    value: 'bridges',
  },
  {
    id: 4,
    label: { ru: 'Здания и комплексы', tj: 'Биноҳо ва маҷмааҳо', en: 'Buildings & complexes' },
    value: 'buildings',
  },
  { id: 5, label: { ru: 'Промышленность', tj: 'Саноат', en: 'Industry' }, value: 'industry' },
  {
    id: 6,
    label: { ru: 'Энергетика и ЛЭП', tj: 'Энергетика ва ИЭП', en: 'Energy & Power lines' },
    value: 'energy',
  },
  { id: 7, label: { ru: 'Горная добыча', tj: 'Истихроҷи кӯҳӣ', en: 'Mining' }, value: 'mining' },
  { id: 8, label: { ru: 'Водоснабжение', tj: 'Обоварӣ', en: 'Water supply' }, value: 'water' },
];