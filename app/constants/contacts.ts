import type { DepartmentContact, RequisiteItem } from '~/types/contact';

export const DEPARTMENTS_DATA: DepartmentContact[] = [
  {
    id: 1,
    title: {
      ru: 'Руководство института',
      tj: 'Роҳбарияти институт',
      en: 'Institute management',
    },
    position: {
      ru: 'Директор ГУП «ТаджикГИИНТИЗ»',
      tj: 'Директори ККД «ТоҷикГИИНТИЗ»',
      en: 'Director of SUE "TajikGIINTIZ"',
    },
    head: {
      ru: 'Камолов Равшан Рахматович',
      tj: 'Камолов Равшан Раҳматович',
      en: 'Kamolov Ravshan Rakhmatovich',
    },
    phone: '+992 (37) 221-74-21',
    email: 'info@giintiz.tj',
    schedule: {
      ru: 'Пн–Пт: 08:00 – 17:00 (Обед: 12:00 – 13:00)',
      tj: 'Дш–Ҷм: 08:00 – 17:00 (Танаффус: 12:00 – 13:00)',
      en: 'Mon–Fri: 08:00 – 17:00 (Lunch: 12:00 – 13:00)',
    },
  },
  {
    id: 2,
    title: {
      ru: 'Производственный отдел',
      tj: 'Шуъбаи истеҳсолӣ',
      en: 'Production department',
    },
    position: {
      ru: 'Заместитель директора по производству',
      tj: 'Муовини директор оид ба истеҳсолот',
      en: 'Deputy Director for Production',
    },
    head: {
      ru: 'Рахимов Собир Каримович',
      tj: 'Раҳимов Собир Каримович',
      en: 'Rakhimov Sobir Karimovich',
    },
    phone: '+992 (37) 221-74-22',
    email: 'izyskaniya@giintiz.tj',
    schedule: {
      ru: 'Пн–Пт: 08:00 – 17:00 (Согласование ТЗ)',
      tj: 'Дш–Ҷм: 08:00 – 17:00 (Мувофиқасозии СТ)',
      en: 'Mon–Fri: 08:00 – 17:00 (TOR approval)',
    },
  },
  {
    id: 3,
    title: {
      ru: 'Отдел геологии и геодезии',
      tj: 'Шуъбаи геология ва геодезия',
      en: 'Department of Geology and Geodesy',
    },
    position: {
      ru: 'Начальник изыскательской партии',
      tj: 'Сардори дастаи таҳқиқотӣ',
      en: 'Head of Survey Party',
    },
    head: {
      ru: 'Мирзоев Джамшед Шарифович',
      tj: 'Мирзоев Ҷамшед Шарифович',
      en: 'Mirzoev Jamshed Sharifovich',
    },
    phone: '+992 (37) 221-74-25',
    email: 'geology@giintiz.tj',
    schedule: {
      ru: 'Пн–Пт: 08:00 – 17:00',
      tj: 'Дш–Ҷм: 08:00 – 17:00',
      en: 'Mon–Fri: 08:00 – 17:00',
    },
  },
  {
    id: 4,
    title: {
      ru: 'Испытательная лаборатория',
      tj: 'Лабораторияи озмоишӣ',
      en: 'Testing Laboratory',
    },
    position: {
      ru: 'Заведующая лабораторией',
      tj: 'Мудири лаборатория',
      en: 'Head of Laboratory',
    },
    head: {
      ru: 'Каримова Зарина Акрамовна',
      tj: 'Каримова Зарина Акрамовна',
      en: 'Karimova Zarina Akramovna',
    },
    phone: '+992 (37) 221-74-23',
    email: 'lab@giintiz.tj',
    schedule: {
      ru: 'Пн–Сб: 08:00 – 16:00 (Приём образцов)',
      tj: 'Дш–Шн: 08:00 – 16:00 (Қабули намунаҳо)',
      en: 'Mon–Sat: 08:00 – 16:00 (Sample acceptance)',
    },
  },
  {
    id: 5,
    title: {
      ru: 'Гидрогеология и сейсмология',
      tj: 'Гидрогеология ва сейсмология',
      en: 'Hydrogeology and Seismology',
    },
    position: {
      ru: 'Главный гидрогеолог',
      tj: 'Саргидрогеолог',
      en: 'Chief Hydrogeologist',
    },
    head: {
      ru: 'Азизов Парвиз Рустамович',
      tj: 'Азизов Парвиз Рустамович',
      en: 'Azizov Parviz Rustamovich',
    },
    phone: '+992 (37) 221-74-26',
    email: 'hydro@giintiz.tj',
    schedule: {
      ru: 'Пн–Пт: 08:00 – 17:00',
      tj: 'Дш–Ҷм: 08:00 – 17:00',
      en: 'Mon–Fri: 08:00 – 17:00',
    },
  },
  {
    id: 6,
    title: {
      ru: 'Бухгалтерия и кадры',
      tj: 'Муҳосибот ва кадрҳо',
      en: 'Accounting and HR',
    },
    position: {
      ru: 'Главный бухгалтер',
      tj: 'Сармуҳосиб',
      en: 'Chief Accountant',
    },
    head: {
      ru: 'Умарова Фируза Назировна',
      tj: 'Умарова Фирӯза Назировна',
      en: 'Umarova Firuza Nazirovna',
    },
    phone: '+992 (37) 221-74-24',
    email: 'hr@giintiz.tj',
    schedule: {
      ru: 'Пн–Пт: 09:00 – 16:00 (Договоры)',
      tj: 'Дш–Ҷм: 09:00 – 16:00 (Шартномаҳо)',
      en: 'Mon–Fri: 09:00 – 16:00 (Contracts)',
    },
  },
];

export const REQUISITES_DATA: RequisiteItem[] = [
  {
    label: {
      ru: 'Полное наименование',
      tj: 'Номи пурра',
      en: 'Full name',
    },
    value: {
      ru: 'ГУП «ТаджикГИИНТИЗ»',
      tj: 'ККД «ТоҷикГИИНТИЗ»',
      en: 'SUE "TajikGIINTIZ"',
    },
  },
  {
    label: {
      ru: 'Ведомство',
      tj: 'Идора',
      en: 'Authority',
    },
    value: {
      ru: 'Комитет по архитектуре и строительству при Правительстве РТ',
      tj: 'Кумитаи меъморӣ ва сохтмони назди Ҳукумати ҶТ',
      en: 'Committee for Architecture and Construction under the Government of RT',
    },
  },
  {
    label: {
      ru: 'Форма собственности',
      tj: 'Шакли моликият',
      en: 'Ownership form',
    },
    value: {
      ru: 'Государственное унитарное предприятие',
      tj: 'Корхонаи дунитарии давлатӣ',
      en: 'State Unitary Enterprise',
    },
  },
  {
    label: {
      ru: 'ИНН',
      tj: 'РМА (ИНН)',
      en: 'TIN (INN)',
    },
    value: {
      ru: '010012845',
      tj: '010012845',
      en: '010012845',
    },
  },
  {
    label: {
      ru: 'Обслуживающий банк',
      tj: 'Бонки хизматрасон',
      en: 'Servicing bank',
    },
    value: {
      ru: 'ГСБ РТ «Амонатбонк»',
      tj: 'БДА ҶТ «Амонатбонк»',
      en: 'SSB RT "Amonatbonk"',
    },
  },
  {
    label: {
      ru: 'Юридический адрес',
      tj: 'Суроғаи ҳуқуқӣ',
      en: 'Legal address',
    },
    value: {
      ru: 'Республика Таджикистан, 734025, г. Душанбе, ул. Н. Хувайдуллоева, 2/1',
      tj: 'Ҷумҳурии Тоҷикистон, 734025, ш. Душанбе, кӯч. Н. Хувайдуллоев, 2/1',
      en: 'Republic of Tajikistan, 734025, Dushanbe, 2/1 N. Khuvaydulloev str.',
    },
  },
];