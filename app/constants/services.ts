import type { ServiceCategoryTab } from '~/types/service';

export const SERVICE_CATEGORY_TAB: ServiceCategoryTab[] = [
  { id: 1, label: { ru: 'Все', tj: 'Ҳама', en: 'All' }, value: 'all' },
  { id: 2, label: { ru: 'Геология', tj: 'Геология', en: 'Geology' }, value: 'geology' },
  { id: 3, label: { ru: 'Геодезия', tj: 'Геодезия', en: 'Geodesy' }, value: 'geodesy' },
  {
    id: 4,
    label: { ru: 'Гидрогеология', tj: 'Гидрогеология', en: 'Hydrogeology' },
    value: 'hydrogeology',
  },
  { id: 5, label: { ru: 'Сейсмология', tj: 'Сейсмология', en: 'Seismology' }, value: 'seismic' },
  { id: 6, label: { ru: 'Лаборатория', tj: 'Лаборатория', en: 'Laboratory' }, value: 'lab' },
  { id: 7, label: { ru: 'Экология', tj: 'Экология', en: 'Ecology' }, value: 'ecology' },
  {
    id: 8,
    label: { ru: 'Гидрометеорология', tj: 'Гидрометеорология', en: 'Hydrometeorology' },
    value: 'hydrometeorology',
  },
];