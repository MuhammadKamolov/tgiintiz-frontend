import type { ServiceCategoryTab, ServiceItem } from '~/types/service';

export const SERVICE_CATEGORY_TAB: ServiceCategoryTab[] = [
  { id: 'all', label: 'Все', value: 'all' },
  { id: 'geology', label: 'Геология', value: 'geology' },
  { id: 'geodesy', label: 'Геодезия', value: 'geodesy' },
  { id: 'ecology', label: 'Экология', value: 'ecology' },
  { id: 'lab', label: 'Лаборатория', value: 'lab' },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 1,
    number: '01 / 04',
    category: 'geology',
    categoryLabel: 'Геология',
    title: 'Инженерно-геологические изыскания',
    description: 'Изучение грунтов и гидрогеологии для устойчивых оснований',
    fullDescription:
      'Комплексные инженерно-геологические исследования, включающие бурение скважин, отбор образцов грунта и грунтовых вод, лабораторный анализ физико-механических свойств. Результат — достоверная геологическая модель площадки строительства, обосновывающая тип и параметры фундаментов.',
    imageUrl: '/images/main-image-service-geology.webp',
  },
  {
    id: 2,
    number: '02 / 04',
    category: 'geodesy',
    categoryLabel: 'Геодезия',
    title: 'Инженерно-геодезические изыскания',
    description: 'Точное пространственное позиционирование и топосъёмка',
    fullDescription:
      'Создание и развитие геодезических сетей, топографическая съёмка в масштабах 1:500–1:5000, вынос проектов в натуру и исполнительная съёмка. Применение GNSS-технологий и электронных тахеометров обеспечивает сантиметровую точность на любой площади.',
    imageUrl: '/images/main-image-service-geodesy.webp',
  },
  {
    id: 3,
    number: '03 / 04',
    category: 'ecology',
    categoryLabel: 'Экология',
    title: 'Инженерно-экологические изыскания',
    description: 'Оценка воздействия на окружающую среду',
    fullDescription:
      'Экологические исследования состояния компонентов природной среды: почв, поверхностных и подземных вод, атмосферного воздуха, радиационной обстановки. Подготовка материалов для ОВОС и экологического обоснования хозяйственной деятельности.',
    imageUrl: '/images/main-image-service-ecology.webp',
  },
  {
    id: 4,
    number: '04 / 04',
    category: 'lab',
    categoryLabel: 'Лаборатория',
    title: 'Испытательная лаборатория грунтов',
    description: 'Аккредитованные испытания физико-механических свойств',
    fullDescription:
      'Аккредитованная испытательная лаборатория выполняет комплексные исследования грунтов и грунтовых вод: гранулометрический состав, плотность, влажность, прочностные и деформационные характеристики, химический анализ. Все методы аттестованы в системе аккредитации Госстандарта.',
    imageUrl: '/images/main-image-service-lab.webp',
  },
];

export default SERVICES_DATA;
