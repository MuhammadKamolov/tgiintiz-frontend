import type { TimelineItem, EquipmentItem, SpecialistItem } from '~/types/about';

export const TIMELINE_DATA: TimelineItem[] = [
  {
    year: '1972',
    title: 'Основание института',
    description:
      'Создан как специализированная изыскательская организация при Госстрое Таджикской ССР.',
  },
  {
    year: '1991',
    title: 'Аккредитация лаборатории',
    description: 'Первая государственная аккредитация испытательной лаборатории грунтов.',
  },
  {
    year: '2008',
    title: 'Модернизация парка',
    description: 'Закупка GNSS-приёмников и электронных тахеометров нового поколения.',
  },
  {
    year: '2019',
    title: 'Цифровая лаборатория',
    description: 'Внедрение автоматизированных систем испытаний и цифровых протоколов.',
  },
  {
    year: '2024',
    title: 'ISO 9001:2015',
    description: 'Сертификация системы менеджмента качества на все виды изысканий.',
  },
];

export const EQUIPMENT_DATA: EquipmentItem[] = [
  { id: 1, count: '12 ед.', label: 'Буровые установки' },
  { id: 2, count: '8 ед.', label: 'Электронные тахеометры' },
  { id: 3, count: '14 ед.', label: 'GNSS-приёмники' },
  { id: 4, count: '23 ед.', label: 'Лабораторные стенды' },
];

export const SPECIALISTS_DATA: SpecialistItem[] = [
  { id: 1, count: 9, title: 'Доктора и кандидаты наук', category: 'НАУЧНОЕ РУКОВОДСТВО' },
  { id: 2, count: 18, title: 'Инженеры-геологи', category: 'I КАТЕГОРИЯ' },
  { id: 3, count: 12, title: 'Инженеры-геодезисты', category: 'I КАТЕГОРИЯ' },
  { id: 4, count: 21, title: 'Лаборанты-испытатели', category: 'ГОССТАНДАРТ' },
];
