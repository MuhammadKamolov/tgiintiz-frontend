import type { TimelineItem, EquipmentItem, SpecialistItem, DocumentItem } from '~/types/about';

export const TIMELINE_DATA: TimelineItem[] = [
  {
    year: '1972',
    title: {
      ru: 'Основание института',
      tj: 'Таъсиси институт',
      en: 'Foundation of the institute',
    },
    description: {
      ru: 'Создан как головная изыскательская организация при Госстрое Таджикской ССР для обеспечения гидроэнергетического и гражданского строительства.',
      tj: 'Ҳамчун ташкилоти пешбари таҳқиқотӣ дар назди Сохтмони давлатии ҶШС Тоҷикистон барои таъмини сохтмони гидроэнергетикӣ ва шаҳрвандӣ таъсис дода шудааст.',
      en: 'Founded as the leading survey organization under the State Construction Committee of the Tajik SSR to support hydroenergy and civil construction.',
    },
  },
  {
    year: '1998',
    title: {
      ru: 'Расширение геологического профиля',
      tj: 'Васеънамоии самти геологӣ',
      en: 'Expansion of geological profile',
    },
    description: {
      ru: 'Внедрение технологий глубокого колонкового бурения и геофизических методов исследований высокогорных массивов.',
      tj: 'Ҷорикунии технологияҳои пармакунии чуқури устувонаӣ ва усулҳои геофизикии таҳқиқи массивҳои кӯҳсор.',
      en: 'Implementation of deep core drilling technologies and geophysical survey methods for high-mountain massifs.',
    },
  },
  {
    year: '2012',
    title: {
      ru: 'Модернизация лаборатории',
      tj: 'Навсозии лаборатория',
      en: 'Laboratory modernization',
    },
    description: {
      ru: 'Оснащение испытательного центра автоматизированными прессами Tecnotest (Италия) и комплексом ELE International (Великобритания).',
      tj: 'Ҷаҳононидани маркази озмоишӣ бо прессҳои автоматикунонидашудаи Tecnotest (Италия) ва комплекси ELE International (Британияи Кабир).',
      en: 'Equipping the testing center with automated Tecnotest presses (Italy) and an ELE International system (UK).',
    },
  },
  {
    year: '2020',
    title: {
      ru: 'Цифровизация геодезии',
      tj: 'Рақамикунонии геодезия',
      en: 'Geodesy digitalization',
    },
    description: {
      ru: 'Полный переход на двухчастотные GNSS-комплексы Leica и тахеометрические системы высокой точности.',
      tj: 'Гузариши пурра ба комплексҳои дубасомади GNSS Leica ва системаҳои тахеометрии дақиқии баланд.',
      en: 'Full transition to dual-frequency Leica GNSS systems and high-precision total station networks.',
    },
  },
  {
    year: '2024',
    title: {
      ru: 'Подтверждение аккредитации и ISO 9001',
      tj: 'Тасдиқи эътироф ва ISO 9001',
      en: 'Accreditation confirmation & ISO 9001',
    },
    description: {
      ru: 'Продление государственных лицензий, подтверждение аккредитации лаборатории по ISO/IEC 17025 и сертификация менеджмента качества.',
      tj: 'Тамдиди литсензияҳои давлатӣ, тасдиқи эътирофи лаборатория мувофиқи ISO/IEC 17025 ва сертификатсияи идоракунии сифат.',
      en: 'Renewal of state licenses, confirmation of laboratory accreditation under ISO/IEC 17025, and quality management certification.',
    },
  },
];

export const EQUIPMENT_DATA: EquipmentItem[] = [
  {
    id: 1,
    count: { ru: '16 ед.', tj: '16 ад.', en: '16 units' },
    label: {
      ru: 'Буровые установки (УРБ-2А2, ПБУ-2, ЗИФ)',
      tj: 'Дастгоҳҳои пармакунӣ (УРБ-2А2, ПБУ-2, ЗИФ)',
      en: 'Drilling rigs (URB-2A2, PBU-2, ZIF)',
    },
  },
  {
    id: 2,
    count: { ru: '22 ед.', tj: '22 ад.', en: '22 units' },
    label: {
      ru: 'Тахеометры и GNSS-приёмники Leica',
      tj: 'Тахеометрҳо ва GNSS-қабулкунакҳои Leica',
      en: 'Leica total stations and GNSS receivers',
    },
  },
  {
    id: 3,
    count: { ru: '35 ед.', tj: '35 ад.', en: '35 units' },
    label: {
      ru: 'Стенды Tecnotest & ELE International',
      tj: 'Стендҳои Tecnotest & ELE International',
      en: 'Tecnotest & ELE International test stands',
    },
  },
  {
    id: 4,
    count: { ru: '18 ед.', tj: '18 ад.', en: '18 units' },
    label: {
      ru: 'Сейсмостанции и пьезометрические датчики',
      tj: 'Сейсмостансияҳо ва датчикҳои пьезометрӣ',
      en: 'Seismographs and piezometric sensors',
    },
  },
];

export const SPECIALISTS_DATA: SpecialistItem[] = [
  {
    id: 1,
    count: 8,
    title: {
      ru: 'Доктора и кандидаты наук',
      tj: 'Докторҳо ва номзадҳои илм',
      en: 'Doctors & Candidates of Science',
    },
    category: {
      ru: 'НАУЧНОЕ РУКОВОДСТВО',
      tj: 'РОҲБАРИИ ИЛМӢ',
      en: 'SCIENTIFIC MANAGEMENT',
    },
  },
  {
    id: 2,
    count: 24,
    title: {
      ru: 'Инженеры-геологи и гидрогеологи',
      tj: 'Муҳандисон-геологҳо ва гидрогеологҳо',
      en: 'Geological & hydrogeological engineers',
    },
    category: {
      ru: 'I КАТЕГОРИЯ',
      tj: 'КАТЕГОРИЯИ I',
      en: 'CATEGORY I',
    },
  },
  {
    id: 3,
    count: 18,
    title: {
      ru: 'Инженеры-геодезисты и топографы',
      tj: 'Муҳандисон-геодезистҳо ва топографҳо',
      en: 'Geodetic engineers & topographers',
    },
    category: {
      ru: 'I КАТЕГОРИЯ',
      tj: 'КАТЕГОРИЯИ I',
      en: 'CATEGORY I',
    },
  },
  {
    id: 4,
    count: 30,
    title: {
      ru: 'Техники и лаборанты-испытатели',
      tj: 'Техникҳо ва лаборантҳои озмоишӣ',
      en: 'Technicians & laboratory testers',
    },
    category: {
      ru: 'ТАДЖИКСТАНДАРТ',
      tj: 'ТОҶИКИСТОНСТАНДАРТ',
      en: 'TAJIKSTANDART',
    },
  },
];

export const DOCUMENTS_DATA: DocumentItem[] = [
  {
    id: 1,
    badge: { ru: 'ЛИЦЕНЗИЯ', tj: 'ЛИТСЕНЗИЯ', en: 'LICENSE' },
    code: {
      ru: 'Серия РЗ-7 № 0005609',
      tj: 'Силсилаи РЗ-7 № 0005609',
      en: 'Series RZ-7 No. 0005609',
    },
    title: {
      ru: 'Главная лицензия на проведение инженерно-технических изысканий и проектирование',
      tj: 'Литсензияи асосӣ барои гузаронидани таҳқиқоти муҳандисӣ-техникӣ ва лоиҳакашӣ',
      en: 'Main license for engineering-technical surveys and design',
    },
    issuer: {
      ru: 'Комитет по архитектуре и строительству при Правительстве РТ',
      tj: 'Кумитаи меъморӣ ва сохтмони назди Ҳукумати ҶТ',
      en: 'Committee for Architecture and Construction under the Government of RT',
    },
    validUntil: {
      ru: 'Действует до 08.09.2027',
      tj: 'То 08.09.2027 амал мекунад',
      en: 'Valid until 08.09.2027',
    },
    imageUrl: '/images/licenses/license-1.webp',
  },
  {
    id: 2,
    badge: { ru: 'ПРИЛОЖЕНИЕ', tj: 'ИЛОВА', en: 'APPENDIX' },
    code: {
      ru: 'К лицензии № 0005609',
      tj: 'Ба литсензияи № 0005609',
      en: 'To license No. 0005609',
    },
    title: {
      ru: 'Разрешённые виды работ: геология, геодезия, лаборатория, сейсмология и гидрогеология',
      tj: 'Намудҳои иҷозатдодашудаи корҳо: геология, геодезия, лаборатория, сейсмология ва гидрогеология',
      en: 'Permitted work types: geology, geodesy, laboratory, seismology, and hydrogeology',
    },
    issuer: {
      ru: 'Служба лицензирования градостроительной деятельности РТ',
      tj: 'Хизматрасонии литсензиядиҳии фаъолияти шаҳрсозии ҶТ',
      en: 'Urban Planning Licensing Service of RT',
    },
    validUntil: {
      ru: 'Действует до 08.09.2027',
      tj: 'То 08.09.2027 амал мекунад',
      en: 'Valid until 08.09.2027',
    },
    imageUrl: '/images/licenses/license-2.webp',
  },
  {
    id: 3,
    badge: { ru: 'СВИДЕТЕЛЬСТВО', tj: 'ШАҲОДАТНОМА', en: 'CERTIFICATE' },
    code: {
      ru: 'Рег. № 001-3047',
      tj: 'Рақами қайд № 001-3047',
      en: 'Reg. No. 001-3047',
    },
    title: {
      ru: 'Свидетельство о государственной перерегистрации ОАО «ГИИНТИЗ»',
      tj: 'Шаҳодатнома дар бораи азнавбақайдгирии давлатии ҶСК «ГИИНТИЗ»',
      en: 'State re-registration certificate of OJSC "GIINTIZ"',
    },
    issuer: {
      ru: 'Министерство юстиции Республики Таджикистан',
      tj: 'Вазорати адлияи Ҷумҳурии Тоҷикистон',
      en: 'Ministry of Justice of the Republic of Tajikistan',
    },
    validUntil: {
      ru: 'Бессрочно',
      tj: 'Бемаҳдуд',
      en: 'Indefinite',
    },
    imageUrl: '/images/licenses/license-3.webp',
  },
  {
    id: 4,
    badge: { ru: 'ЛИЦЕНЗИЯ', tj: 'ЛИТСЕНЗИЯ', en: 'LICENSE' },
    code: {
      ru: 'Серия ДБ-2 № 0159',
      tj: 'Силсилаи ДБ-2 № 0159',
      en: 'Series DB-2 No. 0159',
    },
    title: {
      ru: 'Разрешение на гидрографические и метеорологические исследования',
      tj: 'Иҷозатнома барои таҳқиқоти гидрографӣ ва метеорологӣ',
      en: 'Permit for hydrographic and meteorological studies',
    },
    issuer: {
      ru: 'Лицензионный центр',
      tj: 'Маркази литсензиядиҳӣ',
      en: 'Licensing Center',
    },
    validUntil: {
      ru: 'Действующая',
      tj: 'Амалкунанда',
      en: 'Valid',
    },
    imageUrl: '/images/licenses/license-4.webp',
  },
  {
    id: 5,
    badge: { ru: 'ВЫПИСКА', tj: 'ИҚТИБОС', en: 'EXTRACT' },
    code: {
      ru: 'РЯМ 0310001038',
      tj: 'РЯМ 0310001038',
      en: 'Reg. No. 0310001038',
    },
    title: {
      ru: 'Выписка из Единого государственного реестра юридических лиц (Иқтибос)',
      tj: 'Иқтибос аз Феҳристи ягонаи давлатии шахсони ҳуқуқӣ',
      en: 'Extract from the Unified State Register of Legal Entities',
    },
    issuer: {
      ru: 'Налоговый комитет при Правительстве РТ',
      tj: 'Кумитаи андози назди Ҳукумати ҶТ',
      en: 'Tax Committee under the Government of RT',
    },
    validUntil: {
      ru: 'Бессрочно',
      tj: 'Бемаҳдуд',
      en: 'Indefinite',
    },
    imageUrl: '/images/licenses/license-5.webp',
  },
  {
    id: 6,
    badge: { ru: 'СОБСТВЕННОСТЬ', tj: 'МОЛИКИЯТ', en: 'PROPERTY' },
    code: {
      ru: 'Серия ДН № 0473471',
      tj: 'Силсилаи ДН № 0473471',
      en: 'Series DN No. 0473471',
    },
    title: {
      ru: 'Свидетельство о праве собственности на производственную базу и лаборатории',
      tj: 'Шаҳодатномаи ҳуқуқи моликият ба базаи истеҳсолӣ ва лабораторияҳо',
      en: 'Ownership certificate for production base and laboratories',
    },
    issuer: {
      ru: 'Министерство юстиции РТ',
      tj: 'Вазорати адлияи ҶТ',
      en: 'Ministry of Justice of RT',
    },
    validUntil: {
      ru: 'Бессрочно',
      tj: 'Бемаҳдуд',
      en: 'Indefinite',
    },
    imageUrl: '/images/licenses/license-6.webp',
  },
];
