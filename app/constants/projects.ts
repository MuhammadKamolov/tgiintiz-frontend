import type { ProjectItem, ProjectCategoryTab } from '~/types/project';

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

export const PROJECT_DATA: ProjectItem[] = [
  {
    id: 1,
    slug: 'ges-rogun-nurek-cascade',
    category: 'bridges',
    categoryLabel: {
      ru: 'Гидросооружения и мосты',
      tj: 'Иншооти гидрокӯҳӣ ва пулҳо',
      en: 'Hydraulic structures and bridges',
    },
    year: 2023,
    client: {
      ru: 'Гидроэнергетические предприятия РТ',
      tj: 'Корхонаҳои гидроэнергетикии ҶТ',
      en: 'Hydroelectric enterprises of RT',
    },
    title: {
      ru: 'Комплексные изыскания на Рогунской, Нурекской и других ГЭС',
      tj: 'Таҳқиқоти комплексӣ дар НОБ-и Роғун, Норак ва дигар НОБ-ҳо',
      en: 'Comprehensive surveys at Rogun, Nurek and other HPPs',
    },
    location: {
      ru: 'Рогунская, Нурекская, Хорогская, Мургабская, Варзобская, Кайракумская ГЭС',
      tj: 'НОБ-ҳои Роғун, Норак, Хоруғ, Мурғоб, Варзоб, Қайроққум',
      en: 'Rogun, Nurek, Khorog, Murghab, Varzob, Qairoqqum HPPs',
    },
    fullDescription: {
      ru: 'Инженерно-технические изыскания на гидроэнергетических объектах Таджикистана. Включали установку пьезометрических датчиков и полевые опытные испытания (SPT, CPT, кустовые откачки скважин).',
      tj: 'Таҳқиқоти муҳандисӣ-техникӣ дар объектҳои гидроэнергетикии Тоҷикистон. Насби датчикҳои пьезометрӣ ва озмоишҳои саҳроиро (SPT, CPT, обкашии чоҳҳо) дар бар гирифт.',
      en: 'Engineering and technical surveys at hydroelectric facilities in Tajikistan. Included piezometric sensors installation and field testing (SPT, CPT, pumping tests).',
    },
    imageUrl: '/images/projects/main-project-images/main-image-project-1.webp',
    images: [
      '/images/projects/rogun/image-1.webp',
      '/images/projects/rogun/image-2.webp',
      '/images/projects/rogun/image-3.webp',
      '/images/projects/rogun/image-4.webp',
    ],
    status: 'completed',
    statusLabel: { ru: 'Завершён', tj: 'Иҷро шуд', en: 'Completed' },
    workScope: [
      {
        ru: 'Топографические и геодезические изыскания',
        tj: 'Таҳқиқоти топографӣ ва геодезӣ',
        en: 'Topographic and geodetic surveys',
      },
      {
        ru: 'Инженерно-геологические и гидрогеологические работы',
        tj: 'Корҳои муҳандисӣ-геологӣ ва гидрогеологӣ',
        en: 'Engineering geological & hydrogeological works',
      },
      { ru: 'Геофизические исследования', tj: 'Таҳқиқоти геофизикӣ', en: 'Geophysical studies' },
      {
        ru: 'Установка пьезометрических датчиков',
        tj: 'Насби датчикҳои пьезометрӣ',
        en: 'Piezometric sensor installation',
      },
      {
        ru: 'Полевые опытные работы (SPT, CPT, откачка кустовых скважин)',
        tj: 'Корҳои озмоишии саҳроӣ (SPT, CPT, обкашӣ)',
        en: 'Field testing (SPT, CPT, pumping tests)',
      },
    ],
    geologicalSection: [
      {
        id: 1,
        layer: {
          ru: 'Делювиально-пролювиальный слой',
          tj: 'Қабати делювиалию пролювиали',
          en: 'Deluvial-proluval layer',
        },
        depth: '0 - 2.5 м',
        soilType: {
          ru: 'Суглинок с включением щебня и дресвы до 25%',
          tj: 'Суглинок бо санги майда ва дресва то 25%',
          en: 'Loam with gravel inclusion up to 25%',
        },
      },
      {
        id: 2,
        layer: { ru: 'Аллювиальный горизонт', tj: 'Горизонти аллювиали', en: 'Alluvial horizon' },
        depth: '2.5 - 12.0 м',
        soilType: {
          ru: 'Галечниковый грунт с песчано-гравийным заполнителем и валунами',
          tj: 'Хоки санглохи бо рег ва сангҳои калон',
          en: 'Pebble soil with sand-gravel filler and boulders',
        },
      },
      {
        id: 3,
        layer: {
          ru: 'Скальный массив (Коренные породы)',
          tj: 'Массиви сангӣ (Ҷинсҳои таҳҷоӣ)',
          en: 'Bedrock massif',
        },
        depth: '12.0 - 50.0 м',
        soilType: {
          ru: 'Песчаники и алевролит монолитный высокой прочности',
          tj: 'Санги регӣ ва алевролити монолитии мустаҳкам',
          en: 'High-strength monolithic sandstone and siltstone',
        },
      },
    ],
  },
  {
    id: 2,
    slug: 'posolskie-kompleksy',
    category: 'buildings',
    categoryLabel: {
      ru: 'Здания и комплексы',
      tj: 'Биноҳо ва маҷмааҳо',
      en: 'Buildings & complexes',
    },
    year: 2022,
    client: {
      ru: 'Посольства США, России, ИРА, Японии, КНР',
      tj: 'Сафоратхонаҳои ИМА, Русия, ҶИА, Ҷопон, ҶХХ',
      en: 'Embassies of USA, Russia, IRA, Japan, PRC',
    },
    title: {
      ru: 'Посольские комплексы в Душанбе и Кабуле',
      tj: 'Маҷмааҳои сафоратхонаҳо дар Душанбе ва Кобул',
      en: 'Embassy complexes in Dushanbe and Kabul',
    },
    location: {
      ru: 'г. Душанбе (Таджикистан), г. Кабул (Афганистан)',
      tj: 'ш. Душанбе (Тоҷикистон), ш. Кобул (Афғонистон)',
      en: 'Dushanbe (Tajikistan), Kabul (Afghanistan)',
    },
    fullDescription: {
      ru: 'Комплекс инженерно-изыскательских и строительных работ для посольских комплексов иностранных государств в г. Душанбе и Посольства Республики Таджикистан в г. Кабуле.',
      tj: 'Маҷмӯи корҳои муҳандисӣ-таҳқиқотӣ ва сохтмонӣ барои маҷмааҳои сафоратхонаҳои давлатҳои хориҷӣ дар ш. Душанбе ва Сафорати ҶТ дар ш. Кобул.',
      en: 'Engineering survey and construction work for foreign embassy complexes in Dushanbe and the Embassy of RT in Kabul.',
    },
    imageUrl: '/images/projects/main-project-images/main-image-project-2.webp',
    status: 'completed',
    statusLabel: { ru: 'Завершён', tj: 'Иҷро шуд', en: 'Completed' },
    workScope: [
      {
        ru: 'Топографические и геодезические изыскания',
        tj: 'Таҳқиқоти топографӣ ва геодезӣ',
        en: 'Topographic and geodetic surveys',
      },
      {
        ru: 'Инженерно-геологические работы',
        tj: 'Корҳои муҳандисӣ-геологӣ',
        en: 'Engineering geological works',
      },
      { ru: 'Гидрологические исследования', tj: 'Таҳқиқоти гидрологӣ', en: 'Hydrological studies' },
      { ru: 'Строительные работы', tj: 'Корҳои сохтмонӣ', en: 'Construction works' },
    ],
    geologicalSection: [
      {
        id: 1,
        layer: {
          ru: 'Почвенно-растительный слой',
          tj: 'Қабати хоку наботот',
          en: 'Soil-vegetation layer',
        },
        depth: '0 - 0.5 м',
        soilType: {
          ru: 'Суглинок гумусированный, темно-серый',
          tj: 'Суглинкаи гумусдор, хокистарии тира',
          en: 'Humic loam, dark gray',
        },
      },
      {
        id: 2,
        layer: {
          ru: 'Лёссовидный покровный горизонт',
          tj: 'Горизонти лёссмонанд',
          en: 'Loessial cover horizon',
        },
        depth: '0.5 - 8.0 м',
        soilType: {
          ru: 'Суглинок просадочный I типа по просадочности',
          tj: 'Суглинкаи фурӯнишинандаи намуди I',
          en: 'Type I collapsible loam',
        },
      },
      {
        id: 3,
        layer: {
          ru: 'Подстилающие аллювиальные отложения',
          tj: 'Таҳшиниҳои аллювиалии зерин',
          en: 'Underlying alluvial deposits',
        },
        depth: '8.0 - 25.0 м',
        soilType: {
          ru: 'Галечник плотный с песчаным заполнителем',
          tj: 'Санглохи зич бо пурракунандаи регӣ',
          en: 'Dense pebble with sand filler',
        },
      },
    ],
  },
  {
    id: 3,
    slug: 'aeroporty-dushanbe-khujand',
    category: 'roads',
    categoryLabel: { ru: 'Дороги и транспорт', tj: 'Роҳҳо ва нақлиёт', en: 'Roads & transport' },
    year: 2021,
    client: {
      ru: 'Министерство транспорта РТ',
      tj: 'Вазорати нақлиёти ҶТ',
      en: 'Ministry of Transport of RT',
    },
    title: {
      ru: 'Реконструкция и строительство Аэропортов',
      tj: 'Азнавсозӣ ва сохтмони фурудгоҳҳо',
      en: 'Reconstruction and construction of Airports',
    },
    location: {
      ru: 'г. Душанбе, Айни, Хорог, Худжанд',
      tj: 'ш. Душанбе, Айнӣ, Хоруғ, Хуҷанд',
      en: 'Dushanbe, Ayni, Khorog, Khujand',
    },
    fullDescription: {
      ru: 'Инженерные изыскания для проектов реконструкции, расширения и строительства ключевых аэропортовых комплексов Республики Таджикистан.',
      tj: 'Таҳқиқоти муҳандисӣ барои лоиҳаҳои азнавсозӣ, васеъкунӣ ва сохтмони маҷмааҳои фурудгоҳии Ҷумҳурии Тоҷикистон.',
      en: 'Engineering surveys for reconstruction, expansion, and construction of key airport complexes in RT.',
    },
    imageUrl: '/images/projects/main-project-images/main-image-project-3.webp',
    status: 'completed',
    statusLabel: { ru: 'Завершён', tj: 'Иҷро шуд', en: 'Completed' },
    workScope: [
      {
        ru: 'Топографические и геодезические работы',
        tj: 'Корҳои топографӣ ва геодезӣ',
        en: 'Topographic and geodetic works',
      },
      {
        ru: 'Инженерно-геологические изыскания',
        tj: 'Таҳқиқоти муҳандисӣ-геологӣ',
        en: 'Engineering geological surveys',
      },
      {
        ru: 'Гидрогеологические исследования',
        tj: 'Таҳқиқоти гидрогеологӣ',
        en: 'Hydrogeological studies',
      },
      { ru: 'Геофизические изыскания', tj: 'Таҳқиқоти геофизикӣ', en: 'Geophysical surveys' },
    ],
    geologicalSection: [
      {
        id: 1,
        layer: {
          ru: 'Искусственное уплотненное основание',
          tj: 'Пойгоҳи сунъии зичкардашуда',
          en: 'Artificial compacted base',
        },
        depth: '0 - 1.5 м',
        soilType: {
          ru: 'Песчано-гравийная смесь (ПГС) уплотненная',
          tj: 'Омехтаи регию сангӣ (ПГС)-и зичшуда',
          en: 'Compacted sand-gravel mixture',
        },
      },
      {
        id: 2,
        layer: {
          ru: 'Пролювиальный суглинистый пласт',
          tj: 'Қабати суглинистии пролювиали',
          en: 'Proluvial loamy layer',
        },
        depth: '1.5 - 7.0 м',
        soilType: {
          ru: 'Суглинок полутвердый с прослоями песка',
          tj: 'Суглинкаи нимсахт бо қабатҳои рег',
          en: 'Semi-hard loam with sand layers',
        },
      },
      {
        id: 3,
        layer: {
          ru: 'Валунно-галечниковые отложения',
          tj: 'Таҳшиниҳои валунию санглохӣ',
          en: 'Boulder-pebble deposits',
        },
        depth: '7.0 - 30.0 м',
        soilType: {
          ru: 'Галечник водонасыщенный с песчано-гравийным заполнением',
          tj: 'Санглохи обдор бо регию сангӣ',
          en: 'Water-saturated pebbles with sand filler',
        },
      },
    ],
  },
  {
    id: 4,
    slug: 'tadjikskiy-aluminieviy-zavod',
    category: 'industry',
    categoryLabel: { ru: 'Промышленность', tj: 'Саноат', en: 'Industry' },
    year: 2020,
    client: {
      ru: 'ОАО «ТАЛКО» / «Русский Алюминий»',
      tj: 'ҶСК «ТАЛКО» / «Русский Алюминий»',
      en: 'JSC "TALCO" / "Russian Aluminium"',
    },
    title: {
      ru: 'Восстановление Таджикского алюминиевого завода',
      tj: 'Барқарорсозии Корхонаи алюминийи Тоҷик',
      en: 'Reconstruction of the Tajik Aluminum Plant',
    },
    location: {
      ru: 'г. Турсунзаде, г. Душанбе',
      tj: 'ш. Турсунзода, ш. Душанбе',
      en: 'Tursunzoda, Dushanbe',
    },
    fullDescription: {
      ru: 'Комплексные изыскания для восстановления алюминиевого завода, а также строительство здания «Русский Алюминий» с бурением скважин для хозяйственно-питьевого водоснабжения.',
      tj: 'Таҳқиқоти комплексӣ барои барқарорсозии корхонаи алюминий, инчунин сохтмони бинои «Русский Алюминий» бо пармакунии чоҳҳо.',
      en: 'Comprehensive surveys for aluminum plant restoration and building construction with well drilling.',
    },
    imageUrl: '/images/projects/main-project-images/main-image-project-4.webp',
    status: 'completed',
    statusLabel: { ru: 'Завершён', tj: 'Иҷро шуд', en: 'Completed' },
    workScope: [
      {
        ru: 'Топографо-геодезические работы',
        tj: 'Корҳои топографӣ-геодезӣ',
        en: 'Topographic-geodetic works',
      },
      {
        ru: 'Геологические и гидрологические изыскания',
        tj: 'Таҳқиқоти геологӣ ва гидрологӣ',
        en: 'Geological & hydrological surveys',
      },
      {
        ru: 'Бурение скважин для хозпитьевого водоснабжения',
        tj: 'Пармакунии чоҳҳо барои обтаъминкунӣ',
        en: 'Well drilling for water supply',
      },
      { ru: 'Строительные работы', tj: 'Корҳои сохтмонӣ', en: 'Construction works' },
    ],
    geologicalSection: [
      {
        id: 1,
        layer: { ru: 'Техногенная насыпь', tj: 'Хокрезҳои техногенӣ', en: 'Technogenic fill' },
        depth: '0 - 1.0 м',
        soilType: {
          ru: 'Насыпной слой со строительным щебнем',
          tj: 'Қабати хокрезӣ бо санги майдаи сохтмонӣ',
          en: 'Fill layer with crushed stone',
        },
      },
      {
        id: 2,
        layer: { ru: 'Лёссовидные супеси', tj: 'Супесҳои лёссмонанд', en: 'Loessial sandy loams' },
        depth: '1.0 - 10.0 м',
        soilType: {
          ru: 'Супесь пылеватая тугопластичная',
          tj: 'Супеси чанголуди сахт',
          en: 'Dusty stiff sandy loam',
        },
      },
      {
        id: 3,
        layer: {
          ru: 'Конгломераты и валунники',
          tj: 'Конгломератҳо ва сангҳои калон',
          en: 'Conglomerates and boulders',
        },
        depth: '10.0 - 35.0 м',
        soilType: {
          ru: 'Конгломерат на карбонатном цементе',
          tj: 'Конгломерат дар цементи карбонатӣ',
          en: 'Conglomerate on carbonate cement',
        },
      },
    ],
  },
  {
    id: 5,
    slug: 'podstantsii-i-lep-kalpataru',
    category: 'energy',
    categoryLabel: { ru: 'Энергетика и ЛЭП', tj: 'Энергетика ва ИЭП', en: 'Energy & Power lines' },
    year: 2022,
    client: {
      ru: 'Kalpataru Power Transmission Limited (Индия)',
      tj: 'Kalpataru Power Transmission Limited (Ҳиндустон)',
      en: 'Kalpataru Power Transmission Limited (India)',
    },
    title: {
      ru: 'Подстанции 220 кВ и ВЛ Худжанд-Ашт, Регар-Джиликуль',
      tj: 'Зеристгоҳҳои 220 кВ ва ХИЭ Хуҷанд-Ашт, Регар-Ҷиликул',
      en: '220 kV substations and power lines Khujand-Asht, Regar-Jilikul',
    },
    location: {
      ru: 'ПС Геран, Руми, Байпаза, Регар, Кайракум',
      tj: 'ЗС Герон, Рӯмӣ, Бойғозӣ, Регар, Қайроққум',
      en: 'Substations Geran, Rumi, Baipaza, Regar, Qairoqqum',
    },
    fullDescription: {
      ru: 'Комплекс изысканий для строительства подстанций 220 кВ и высоковольтных линий электропередачи, включая геотехнический мониторинг осадок зданий.',
      tj: 'Маҷмӯи таҳқиқот барои сохтмони зеристгоҳҳои 220 кВ ва хатҳои интиқоли барқ, аз ҷумла мониторинги геотехникии фурӯнишинии биноҳо.',
      en: 'Surveys for 220 kV substations and transmission lines construction, including geotechnical monitoring.',
    },
    imageUrl: '/images/projects/main-project-images/main-image-project-5.webp',
    status: 'completed',
    statusLabel: { ru: 'Завершён', tj: 'Иҷро шуд', en: 'Completed' },
    workScope: [
      {
        ru: 'Геологические, гидрогеологические и геофизические изыскания',
        tj: 'Таҳқиқоти геологӣ, гидрогеологӣ ва геофизикӣ',
        en: 'Geological, hydrogeological & geophysical surveys',
      },
      {
        ru: 'Наблюдения за осадками зданий и сооружений',
        tj: 'Мушоҳидаи фурӯнишинии биноҳо ва иншоот',
        en: 'Monitoring of building settlements',
      },
      {
        ru: 'Полевые опытные работы (SPT, CPT, кустовые откачки)',
        tj: 'Корҳои озмоишии саҳроӣ (SPT, CPT, обкашӣ)',
        en: 'Field testing (SPT, CPT, pumping tests)',
      },
      {
        ru: 'Топографическая и геодезическая съемка',
        tj: 'Аксбардории топографӣ ва геодезӣ',
        en: 'Topographic and geodetic survey',
      },
    ],
    geologicalSection: [
      {
        id: 1,
        layer: { ru: 'Покровный суглинок', tj: 'Суглинкаи рӯпӯшӣ', en: 'Cover loam' },
        depth: '0 - 3.0 м',
        soilType: {
          ru: 'Суглинок тяжелый, непросадочный',
          tj: 'Суглинкаи вазнин, нефурӯнишинанда',
          en: 'Heavy non-collapsible loam',
        },
      },
      {
        id: 2,
        layer: { ru: 'Глинистый горизонт', tj: 'Горизонти гилӣ', en: 'Clay horizon' },
        depth: '3.0 - 14.0 м',
        soilType: {
          ru: 'Глина полутвердая с редкими прослоями супеси',
          tj: 'Гили нимсахт бо қабатҳои супес',
          en: 'Semi-hard clay with rare sandy loam layers',
        },
      },
      {
        id: 3,
        layer: {
          ru: 'Плотный галечниковый пласт',
          tj: 'Қабати зичи санглохӣ',
          en: 'Dense pebble layer',
        },
        depth: '14.0 - 40.0 м',
        soilType: {
          ru: 'Галечник с валунами до 20%',
          tj: 'Санглох бо сангҳои калон то 20%',
          en: 'Pebbles with boulders up to 20%',
        },
      },
    ],
  },
  {
    id: 6,
    slug: 'avtodoroga-dushanbe-chanak',
    category: 'roads',
    categoryLabel: { ru: 'Дороги и транспорт', tj: 'Роҳҳо ва нақлиёт', en: 'Roads & transport' },
    year: 2021,
    client: {
      ru: 'Китайские строительные корпорации',
      tj: 'Корпорацияҳои сохтмонии Чин',
      en: 'Chinese construction corporations',
    },
    title: {
      ru: 'Автодорога Душанбе-Чанак и горнорудные объекты',
      tj: 'Роҳи мошингарди Душанбе-Чанок ва объектҳои конканӣ',
      en: 'Dushanbe-Chanak highway and mining facilities',
    },
    location: {
      ru: 'Трасса Душанбе-Чанак, месторождения Кумарг, Пакруд, Кончоч',
      tj: 'Шоҳроҳи Душанбе-Чанок, конҳои Кумарг, Пакруд, Кончоч',
      en: 'Dushanbe-Chanak highway, Kumarg, Pakrud, Konchoch deposits',
    },
    fullDescription: {
      ru: 'Изыскания для строительства автодороги Душанбе — Чанак, а также сопровождение проектов на месторождениях Кумарг, Пакруд, Кончоч, ШафтиМичгон и Чоре.',
      tj: 'Таҳқиқот барои сохтмони роҳи Душанбе — Чанок, инчунин таъминоти лоиҳаҳо дар конҳои Кумарг, Пакруд, Кончоч, ШафтиМичгон ва Чоре.',
      en: 'Surveys for the construction of Dushanbe-Chanak highway and mining projects support.',
    },
    imageUrl: '/images/projects/main-project-images/main-image-project-6.webp',
    status: 'completed',
    statusLabel: { ru: 'Завершён', tj: 'Иҷро шуд', en: 'Completed' },
    workScope: [
      {
        ru: 'Инженерно-геологические исследования горного рельефа',
        tj: 'Таҳқиқоти муҳандисӣ-геологии релефи кӯҳӣ',
        en: 'Engineering geological study of mountain relief',
      },
      {
        ru: 'Топографическая съемка трассы',
        tj: 'Аксбардории топографии шоҳроҳ',
        en: 'Topographic survey of route',
      },
      {
        ru: 'Геодезическое сопровождение объектов разработки',
        tj: 'Таъминоти геодезии объектҳои коркард',
        en: 'Geodetic support of mining facilities',
      },
    ],
    geologicalSection: [
      {
        id: 1,
        layer: {
          ru: 'Элювиально-делювиальный осыпной слой',
          tj: 'Қабати элювиалию делювиали',
          en: 'Eluvial-deluvial talus layer',
        },
        depth: '0 - 3.5 м',
        soilType: {
          ru: 'Глыбово-щебенистый грунт с песчано-глинистым заполнителем',
          tj: 'Хоки сангию майда бо пуркунандаи регӣ',
          en: 'Blocky-crushed stone soil with sandy-clay filler',
        },
      },
      {
        id: 2,
        layer: {
          ru: 'Зона интенсивного выветривания',
          tj: 'Минтақаи бодхӯрдагии пуршиддат',
          en: 'Intense weathering zone',
        },
        depth: '3.5 - 11.0 м',
        soilType: {
          ru: 'Сланцы силикатные сильнотрещиноватые',
          tj: 'Сланецҳои силикатии хеле ёрадор',
          en: 'Highly fractured silicate schists',
        },
      },
      {
        id: 3,
        layer: {
          ru: 'Коренные скальные породы',
          tj: 'Ҷинсҳои санглохии таҳҷоӣ',
          en: 'Bedrock massive',
        },
        depth: '11.0 - 60.0 м',
        soilType: {
          ru: 'Гранит и известняк высокой прочности монолитный',
          tj: 'Гранит ва оҳаксанги монолитии мустаҳкам',
          en: 'High-strength monolithic granite and limestone',
        },
      },
    ],
  },
  {
    id: 7,
    slug: 'universitet-tsentralnoy-azii',
    category: 'buildings',
    categoryLabel: {
      ru: 'Здания и комплексы',
      tj: 'Биноҳо ва маҷмааҳо',
      en: 'Buildings & complexes',
    },
    year: 2021,
    client: {
      ru: 'Фонд Ага-Хана (UCA)',
      tj: 'Фонди Оғохон (UCA)',
      en: 'Aga Khan Foundation (UCA)',
    },
    title: {
      ru: 'Региональный Университет Центральной Азии',
      tj: 'Университети минтақавии Осиёи Марказӣ',
      en: 'University of Central Asia regional campus',
    },
    location: {
      ru: 'г. Хорог (Таджикистан), г. Текели, г. Нарын',
      tj: 'ш. Хоруғ (Тоҷикистон), ш. Текели, ш. Нарин',
      en: 'Khorog (Tajikistan), Tekeli, Naryn',
    },
    fullDescription: {
      ru: 'Комплексные инженерно-геологические, топографические и геофизические изыскания для кампусов международной сети Университета Центральной Азии.',
      tj: 'Таҳқиқоти комплексии муҳандисӣ-геологӣ, топографӣ ва геофизикӣ барои кампусҳои шабакаи байналмилалии Университети Осиёи Марказӣ.',
      en: 'Comprehensive engineering, geological, topographic, and geophysical surveys for UCA campuses.',
    },
    imageUrl: '/images/projects/main-project-images/main-image-project-7.webp',
    status: 'completed',
    statusLabel: { ru: 'Завершён', tj: 'Иҷро шуд', en: 'Completed' },
    workScope: [
      {
        ru: 'Топографические съемки в сложных горных условиях',
        tj: 'Аксбардории топографӣ дар шароити кӯҳсор',
        en: 'Topographic mapping in mountain conditions',
      },
      {
        ru: 'Инженерно-геологические работы под фундаменты кампусов',
        tj: 'Корҳои муҳандисӣ-геологӣ зери таҳдоби кампусҳо',
        en: 'Engineering geology for campus foundations',
      },
      {
        ru: 'Геофизические исследования сейсмичности площадки',
        tj: 'Таҳқиқоти геофизикии сейсмикии майдон',
        en: 'Geophysical site seismicity evaluation',
      },
    ],
    geologicalSection: [
      {
        id: 1,
        layer: {
          ru: 'Делювиальный осыпной грунт',
          tj: 'Хоки делювиали',
          en: 'Deluvial talus soil',
        },
        depth: '0 - 2.0 м',
        soilType: {
          ru: 'Суглинок со щебнем и дресвой до 30%',
          tj: 'Суглинка бо санги майда то 30%',
          en: 'Loam with gravel and debris up to 30%',
        },
      },
      {
        id: 2,
        layer: { ru: 'Скальное основание', tj: 'Пойгоҳи сангӣ', en: 'Rock foundation' },
        depth: '2.0 - 20.0 м',
        soilType: {
          ru: 'Гнейсы и граниты монолитные',
          tj: 'Гнейсҳо ва гранитҳои монолитӣ',
          en: 'Monolithic gneisses and granites',
        },
      },
    ],
  },
  {
    id: 8,
    slug: 'zdravoohranenie-japan-projects',
    category: 'buildings',
    categoryLabel: {
      ru: 'Здания и комплексы',
      tj: 'Биноҳо ва маҷмааҳо',
      en: 'Buildings & complexes',
    },
    year: 2022,
    client: {
      ru: 'Японские компании (JICA)',
      tj: 'Ширкатҳои Ҷопонӣ (JICA)',
      en: 'Japanese companies (JICA)',
    },
    title: {
      ru: 'Реабилитация объектов здравоохранения и энергетики',
      tj: 'Таъмиру барқарорсозии объектҳои тандурустӣ ва энергетика',
      en: 'Rehabilitation of healthcare and energy facilities',
    },
    location: {
      ru: 'Республика Таджикистан (региональные центры)',
      tj: 'Ҷумҳурии Тоҷикистон (марказҳои минтақавӣ)',
      en: 'Republic of Tajikistan (regional centers)',
    },
    fullDescription: {
      ru: 'Инженерные изыскания для проектов модернизации и реабилитации ключевых медицинских учреждений и объектов энергетического сектора.',
      tj: 'Таҳқиқоти муҳандисӣ барои лоиҳаҳои муосиргардонӣ ва барқарорсозии муассисаҳои тиббӣ ва объектҳои бахши энергетика.',
      en: 'Engineering surveys for modernization and rehabilitation of medical facilities and energy sector objects.',
    },
    imageUrl: '/images/projects/main-project-images/main-image-project-8.webp',
    status: 'completed',
    statusLabel: { ru: 'Завершён', tj: 'Иҷро шуд', en: 'Completed' },
    workScope: [
      {
        ru: 'Инженерно-геологическое обследование площадок больниц',
        tj: 'Санҷиши муҳандисӣ-геологии майдони шифохонаҳо',
        en: 'Geological examination of hospital sites',
      },
      {
        ru: 'Топографо-геодезические изыскания',
        tj: 'Таҳқиқоти топографӣ-геодезӣ',
        en: 'Topographic and geodetic surveys',
      },
      {
        ru: 'Сейсмическое микрорайонирование территорий',
        tj: 'Районбандии хурди сейсмикии ҳудудҳо',
        en: 'Seismic microzonation of territories',
      },
    ],
    geologicalSection: [
      {
        id: 1,
        layer: {
          ru: 'Покровный лёссовидный пласт',
          tj: 'Қабати лёссмонанд',
          en: 'Loessial cover layer',
        },
        depth: '0 - 4.5 м',
        soilType: {
          ru: 'Суглинок пылеватый, непросадочный',
          tj: 'Суглинкаи чанголуди нефурӯнишинанда',
          en: 'Dusty non-collapsible loam',
        },
      },
      {
        id: 2,
        layer: { ru: 'Подстилающие галечники', tj: 'Санглохҳои зерин', en: 'Underlying pebbles' },
        depth: '4.5 - 18.0 м',
        soilType: {
          ru: 'Галечник с песчаным заполнителем',
          tj: 'Санглох бо пурракунандаи регӣ',
          en: 'Pebbles with sand filler',
        },
      },
    ],
  },
  {
    id: 9,
    slug: 'gornorudnye-mestorozhdeniya-kumarg-pakrud',
    category: 'mining',
    categoryLabel: { ru: 'Горная добыча', tj: 'Истихроҷи кӯҳӣ', en: 'Mining' },
    year: 2022,
    client: {
      ru: 'Китайские горнорудные корпорации',
      tj: 'Корпорацияҳои конкании Чин',
      en: 'Chinese mining corporations',
    },
    title: {
      ru: 'Изыскания на месторождениях Кумарг, Пакруд и Кончоч',
      tj: 'Таҳқиқот дар конҳои Кумарг, Пакруд ва Кончоч',
      en: 'Surveys at Kumarg, Pakrud, and Konchoch deposits',
    },
    location: {
      ru: 'Месторождения Кумарг, Пакруд, Кончоч, ШафтиМичгон, Чоре',
      tj: 'Конҳои Кумарг, Пакруд, Кончоч, ШафтиМичгон, Чоре',
      en: 'Kumarg, Pakrud, Konchoch, ShaftiMichgon, Chore deposits',
    },
    fullDescription: {
      ru: 'Комплексные инженерно-геологические и топографические изыскания для разработки высокогорных рудных месторождений и строительства инфраструктуры обогатительных комбинатов.',
      tj: 'Таҳқиқоти комплексии муҳандисӣ-геологӣ ва топографӣ барои коркарди конҳои кӯҳии руда ва сохтмони инфрасохтори фабрикаҳо.',
      en: 'Comprehensive engineering-geological and topographic surveys for high-altitude ore deposits.',
    },
    imageUrl: '/images/projects/main-project-images/main-image-project-9.webp',
    status: 'completed',
    statusLabel: { ru: 'Завершён', tj: 'Иҷро шуд', en: 'Completed' },
    workScope: [
      {
        ru: 'Колонковое бурение глубоких скважин (до 300-600 м)',
        tj: 'Пармакунии чоҳҳои чуқур (то 300-600 м)',
        en: 'Core drilling of deep boreholes (up to 300-600 m)',
      },
      {
        ru: 'Геологическая оценка скальных массивов',
        tj: 'Баҳодиҳии геологии массиви сангҳо',
        en: 'Geological assessment of rock massifs',
      },
      {
        ru: 'Топографическая съемка карьеров и площадок',
        tj: 'Аксбардории топографии карьерҳо ва майдонҳо',
        en: 'Topographic survey of quarries and sites',
      },
    ],
    geologicalSection: [
      {
        id: 1,
        layer: {
          ru: 'Выветрелая скальная осыпь',
          tj: 'Осипи сангҳои бодхӯрда',
          en: 'Weathered rock talus',
        },
        depth: '0 - 4.0 м',
        soilType: {
          ru: 'Щебенисто-дресвяный грунт',
          tj: 'Хоки санглохи майда',
          en: 'Crushed stone-debris soil',
        },
      },
      {
        id: 2,
        layer: {
          ru: 'Рудоносный скальный комплекс',
          tj: 'Комплекси сангҳои рудадор',
          en: 'Ore-bearing rock complex',
        },
        depth: '4.0 - 150.0 м',
        soilType: {
          ru: 'Кварциты и метаморфизованные сланцы',
          tj: 'Кварцитҳо ва сланецҳои метаморфӣ',
          en: 'Quartzites and metamorphosed schists',
        },
      },
    ],
  },
  {
    id: 10,
    slug: 'skvazhiny-vodosnabzheniya-dushanbe',
    category: 'water',
    categoryLabel: { ru: 'Водоснабжение', tj: 'Обоварӣ', en: 'Water supply' },
    year: 2023,
    client: {
      ru: 'Промышленные и коммунальные предприятия РТ',
      tj: 'Корхонаҳои саноатӣ ва коммуналии ҶТ',
      en: 'Industrial and municipal enterprises of RT',
    },
    title: {
      ru: 'Бурение скважин хозпитьевого водоснабжения',
      tj: 'Пармакунии чоҳҳои обтаъминкунии хоҷагию нӯшокӣ',
      en: 'Drilling of drinking water supply wells',
    },
    location: {
      ru: 'г. Душанбе, г. Турсунзаде и Согдийская область',
      tj: 'ш. Душанбе, ш. Турсунзода ва вилояти Суғд',
      en: 'Dushanbe, Tursunzoda, and Sughd region',
    },
    fullDescription: {
      ru: 'Поисково-разведочные и эксплуатационные гидрогеологические работы, бурение кустовых скважин ударно-канатным способом и оценка запасов подземных вод для питьевых нужд.',
      tj: 'Корҳои ҷустуҷӯӣ-ктишофӣ ва истифлолати гидрогеологӣ, пармакунии чоҳҳо бо усули зарбавию симивӣ ва баҳодиҳии захираҳои обҳои зеризаминӣ.',
      en: 'Exploration and production hydrogeological operations, well drilling, and groundwater reserves estimation.',
    },
    imageUrl: '/images/projects/main-project-images/main-image-project-10.webp',
    status: 'completed',
    statusLabel: { ru: 'Завершён', tj: 'Иҷро шуд', en: 'Completed' },
    workScope: [
      {
        ru: 'Бурение эксплуатационных скважин диаметром до 500 мм',
        tj: 'Пармакунии чоҳҳо бо қутри то 500 мм',
        en: 'Production well drilling up to 500 mm diameter',
      },
      {
        ru: 'Опытно-фильтрационные работы и кустовые откачки',
        tj: 'Корҳои озмоишии филтратсионӣ ва обкашӣ',
        en: 'Pumping tests and filtration studies',
      },
      {
        ru: 'Химический анализ качества подземных вод',
        tj: 'Таҳлили химиявии сифати обҳои зеризаминӣ',
        en: 'Chemical analysis of groundwater quality',
      },
    ],
    geologicalSection: [
      {
        id: 1,
        layer: { ru: 'Покровные суглинки', tj: 'Суглинкаҳои рӯпӯшӣ', en: 'Cover loams' },
        depth: '0 - 5.0 м',
        soilType: { ru: 'Суглинок пылеватый', tj: 'Суглинкаи чанголуд', en: 'Dusty loam' },
      },
      {
        id: 2,
        layer: { ru: 'Водоносный горизонт', tj: 'Горизонти обдор', en: 'Aquifer horizon' },
        depth: '5.0 - 45.0 м',
        soilType: {
          ru: 'Галечник водонасыщенный с песчаным заполнителем',
          tj: 'Санглохи обдор бо пурракунандаи регӣ',
          en: 'Water-saturated pebbles with sand filler',
        },
      },
    ],
  },
  {
    id: 11,
    slug: 'lep-220kv-khujand-asht',
    category: 'energy',
    categoryLabel: { ru: 'Энергетика и ЛЭП', tj: 'Энергетика ва ИЭП', en: 'Energy & Power lines' },
    year: 2022,
    client: {
      ru: 'Kalpataru Power Transmission Limited (Индия)',
      tj: 'Kalpataru Power Transmission Limited (Ҳиндустон)',
      en: 'Kalpataru Power Transmission Limited (India)',
    },
    title: {
      ru: 'Высоковольтные линии 220 кВ Худжанд-Ашт и Регар-Джиликуль',
      tj: 'Хатҳои баландшиддати 220 кВ Хуҷанд-Ашт ва Регар-Ҷиликул',
      en: '220 kV high-voltage lines Khujand-Asht and Regar-Jilikul',
    },
    location: {
      ru: 'Согдийская и Хатлонская области',
      tj: 'Вилоятҳои Суғд ва Хатлон',
      en: 'Sughd and Khatlon regions',
    },
    fullDescription: {
      ru: 'Инженерно-технические изыскания под трассы высоковольтных линий электропередачи 220 кВ, включая испытания грунтов основания опор (SPT, CPT) и геодезическую привязку.',
      tj: 'Таҳқиқоти муҳандисӣ-техникӣ дар зери хатҳои интиқоли барқи 220 кВ, аз ҷумла озмоиши хоки таҳдоби такягоҳҳо (SPT, CPT) ва вобастакунии геодезӣ.',
      en: 'Engineering and technical surveys for 220 kV power line routes, including soil testing for power tower foundations.',
    },
    imageUrl: '/images/projects/main-project-images/main-image-project-11.webp',
    status: 'completed',
    statusLabel: { ru: 'Завершён', tj: 'Иҷро шуд', en: 'Completed' },
    workScope: [
      {
        ru: 'Топографо-геодезические изыскания трассы ЛЭП',
        tj: 'Таҳқиқоти топографӣ-геодезии шоҳроҳи ИЭП',
        en: 'Topographic and geodetic surveys of power line',
      },
      {
        ru: 'Полевые испытания грунтов под опоры (SPT, CPT)',
        tj: 'Озмоиши саҳроии хок зери такягоҳҳо (SPT, CPT)',
        en: 'Field soil testing for tower foundations (SPT, CPT)',
      },
      {
        ru: 'Геологическое картирование сложного рельефа',
        tj: 'Харитасозии геологии релефи мураккаб',
        en: 'Geological mapping of complex terrain',
      },
    ],
    geologicalSection: [
      {
        id: 1,
        layer: { ru: 'Делювиальный суглинок', tj: 'Суглинкаи делювиали', en: 'Deluvial loam' },
        depth: '0 - 2.0 м',
        soilType: {
          ru: 'Суглинок твёрдый с включением гравия',
          tj: 'Суглинкаи сахт бо санги майда',
          en: 'Hard loam with gravel inclusions',
        },
      },
      {
        id: 2,
        layer: {
          ru: 'Скальные породы основания',
          tj: 'Ҷинсҳои санглохии таҳҷоӣ',
          en: 'Bedrock foundation rocks',
        },
        depth: '2.0 - 15.0 м',
        soilType: {
          ru: 'Песчаник плотный слабовыветрелый',
          tj: 'Санги регӣ зич ва камбодхӯрда',
          en: 'Dense slightly weathered sandstone',
        },
      },
    ],
  },
  {
    id: 12,
    slug: 'podstantsii-220kv-geran-regard',
    category: 'energy',
    categoryLabel: { ru: 'Энергетика и ЛЭП', tj: 'Энергетика ва ИЭП', en: 'Energy & Power lines' },
    year: 2023,
    client: {
      ru: 'ОАХК «Барки Точик»',
      tj: 'ШСХК «Барқи Тоҷик»',
      en: 'Open Stock Holding Company "Barki Tojik"',
    },
    title: {
      ru: 'Комплексные изыскания подстанций 220 кВ',
      tj: 'Таҳқиқоти комплексии зеристгоҳҳои 220 кВ',
      en: 'Comprehensive surveys of 220 kV substations',
    },
    location: {
      ru: 'ПС Геран, Руми, Байпаза, Регар, Кайракум',
      tj: 'ЗС Герон, Рӯмӣ, Бойғозӣ, Регар, Қайроққум',
      en: 'Substations Geran, Rumi, Baipaza, Regar, Qairoqqum',
    },
    fullDescription: {
      ru: 'Инженерно-геологические изыскания, геофизические исследования и геотехнический мониторинг осадок зданий и оборудования ключевых подстанций 220 кВ Таджикистана.',
      tj: 'Таҳқиқоти муҳандисӣ-геологӣ, геофизикӣ ва мониторинги геотехникии фурӯнишинии биноҳо ва таҷҳизоти зеристгоҳҳои 220 кВ Тоҷикистон.',
      en: 'Engineering geological surveys, geophysical studies, and geotechnical monitoring of 220 kV substations.',
    },
    imageUrl: '/images/projects/main-project-images/main-image-project-12.webp',
    status: 'completed',
    statusLabel: { ru: 'Завершён', tj: 'Иҷро шуд', en: 'Completed' },
    workScope: [
      {
        ru: 'Геофизические и сейсморазведочные работы',
        tj: 'Корҳои геофизикӣ ва сейсморазведка',
        en: 'Geophysical and seismic exploration',
      },
      {
        ru: 'Мониторинг осадок зданий и силовых трансформаторов',
        tj: 'Мониторинги фурӯнишинии биноҳо ва трансформаторҳо',
        en: 'Settlement monitoring of buildings & transformers',
      },
      {
        ru: 'Опытно-фильтрационные работы и бурение скважин',
        tj: 'Корҳои озмоишии филтратсионӣ ва пармакунии чоҳҳо',
        en: 'Filtration testing and borehole drilling',
      },
    ],
    geologicalSection: [
      {
        id: 1,
        layer: { ru: 'Покровный суглинок', tj: 'Суглинкаи рӯпӯшӣ', en: 'Cover loam' },
        depth: '0 - 3.5 м',
        soilType: {
          ru: 'Суглинок просадочный',
          tj: 'Суглинкаи фурӯнишинанда',
          en: 'Collapsible loam',
        },
      },
      {
        id: 2,
        layer: {
          ru: 'Галечниковый водоносный пласт',
          tj: 'Қабати санглохи обдор',
          en: 'Pebble aquifer layer',
        },
        depth: '3.5 - 20.0 м',
        soilType: {
          ru: 'Галечник плотный с песчано-гравийным заполнителем',
          tj: 'Санглохи зич бо регию сангӣ',
          en: 'Dense pebbles with sand-gravel filler',
        },
      },
    ],
  },
];


