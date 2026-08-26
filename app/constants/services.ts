import type { ServiceCategoryTab, ServiceItem } from '~/types/service';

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

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 1,
    number: '01 / 07',
    category: 'geology',
    categoryLabel: {
      ru: 'Геология',
      tj: 'Геология',
      en: 'Geology',
    },
    title: {
      ru: 'Инженерно-геологические изыскания и бурение',
      tj: 'Таҳқиқоти муҳандисӣ-геологӣ ва пармакунӣ',
      en: 'Engineering-geological surveys and drilling',
    },
    description: {
      ru: 'Бурение скважин глубиной до 600 м, зондирование CPT/SPT и оценка устойчивости склонов.',
      tj: 'Пармакунии чоҳҳо то чуқурии 600 м, зондкунии CPT/SPT ва баҳодиҳии устувории нишебҳо.',
      en: 'Drilling wells up to 600 m depth, CPT/SPT testing, and slope stability assessment.',
    },
    fullDescription: {
      ru: 'Бурение инженерно-геологических скважин любой категории сложности в условиях высокогорья и сложных грунтов.',
      tj: 'Пармакунии чоҳҳои муҳандисӣ-геологӣ дар шароити кӯҳсор ва хокҳои мураккаб.',
      en: 'Drilling engineering-geological boreholes in high-mountain conditions and complex soils.',
    },
    imageUrl: '/images/services/geologiya-services-main.webp',
    normativeBase: [
      {
        code: 'ГОСТ 25100-2020',
        title: { ru: 'Классификация грунтов', tj: 'Таснифоти хокҳо', en: 'Soil classification' },
      },
      {
        code: 'ГОСТ 20522-2012',
        title: {
          ru: 'Методы статистической обработки результатов',
          tj: 'Усулҳои коркарди омории натиҷаҳо',
          en: 'Statistical data processing methods',
        },
      },
      {
        code: 'СП 22.13330.2016',
        title: {
          ru: 'Основания зданий и сооружений',
          tj: 'Таҳдоби биноҳо ва иншоот',
          en: 'Foundations of buildings and structures',
        },
      },
      {
        code: 'МСН 2.02-01-2021',
        title: {
          ru: 'Основания и фундаменты сооружений РТ',
          tj: 'Пойгоҳҳо ва таҳдобҳои иншооти ҶТ',
          en: 'Bases and foundations of structures of RT',
        },
      },
    ],
    equipment: [
      {
        name: { ru: 'Буровая установка ХҮХ-3', tj: 'Дастгоҳи пармакунии ХҮХ-3', en: 'Drilling rig XYX-3' },
        spec: { ru: 'КОЛОНКОВОЕ БУРЕНИЕ ДО 600 М', tj: 'ПАРМАКУНИИ УСТУВОНАӢ ТО 600 М', en: 'CORE DRILLING UP TO 600 M' },
      },
      {
        name: { ru: 'Установка ПБУ-001 (ЗИЛ-131)', tj: 'Дастгоҳи ПБУ-001 (ЗИЛ-131)', en: 'PBU-001 Rig (ZIL-131)' },
        spec: { ru: 'УДАРНО-КАНАТНОЕ БУРЕНИЕ ДО 150 М', tj: 'ПАРМАКУНИИ ЗАРБАВИЮ СИМӢ ТО 150 М', en: 'CABLE-TOOL DRILLING UP TO 150 M' },
      },
      {
        name: { ru: 'Зонд DPSH / SPT', tj: 'Зонди DPSH / SPT', en: 'DPSH / SPT Probe' },
        spec: {
          ru: 'ДИНАМИЧЕСКОЕ ЗОНДИРОВАНИЕ С МОЛОТОМ 63.5 КГ',
          tj: 'ЗОНДКУНИИ ДИНАМИКИИ БО ЧАКОЧИ 63.5 КГ',
          en: 'DYNAMIC SOUNDING WITH 63.5 KG HAMMER',
        },
      },
      {
        name: { ru: 'Установка УКС-15', tj: 'Дастгоҳи УКС-15', en: 'UKS-15 Rig' },
        spec: { ru: 'ДИАМЕТР БУРЕНИЯ ДО 500 ММ', tj: 'ҚУТРИ ПАРМАКУНӢ ТО 500 ММ', en: 'DRILLING DIAMETER UP TO 500 MM' },
      },
    ],
    workflow: [
      {
        step: '01',
        title: { ru: 'Рекогносцировка', tj: 'Разведкаи пешакӣ', en: 'Reconnaissance' },
        description: {
          ru: 'Полевое обследование рельефа и вынос осей скважин в натуру.',
          tj: 'Таҳқиқи саҳроии релеф ва гузаронидани тирҳои чоҳҳо ба маҳал.',
          en: 'Field relief survey and borehole axis stakeout.',
        },
      },
      {
        step: '02',
        title: { ru: 'Бурение и отбор', tj: 'Пармакунӣ ва намунабардорӣ', en: 'Drilling & sampling' },
        description: {
          ru: 'Проходка скважин/шурфов, отбор монолитов грунта ненарушенной структуры.',
          tj: 'Кофтани чоҳҳо/шурфҳо, гирифтани намунаҳои хоки сохтораш вайроннашуда.',
          en: 'Borehole/test pit drilling and undisturbed soil sampling.',
        },
      },
      {
        step: '03',
        title: { ru: 'Полевые тесты', tj: 'Озмоишҳои саҳроӣ', en: 'Field testing' },
        description: {
          ru: 'Проведение зондирования CPT/SPT и штамповых испытаний.',
          tj: 'Гузаронидани зондкунии CPT/SPT ва озмоишҳои штампӣ.',
          en: 'Conducting CPT/SPT sounding and plate load tests.',
        },
      },
      {
        step: '04',
        title: { ru: 'Технический отчёт', tj: 'Ҳисоботи техникӣ', en: 'Technical report' },
        description: {
          ru: 'Построение геологической модели, физико-механический паспорт и ТЭР.',
          tj: 'Сохтани модели геологӣ, паспорти физикию механикӣ ва АФТ.',
          en: 'Geological modeling, physical-mechanical passport and technical report.',
        },
      },
    ],
  },
  {
    id: 2,
    number: '02 / 07',
    category: 'geodesy',
    categoryLabel: {
      ru: 'Геодезия',
      tj: 'Геодезия',
      en: 'Geodesy',
    },
    title: {
      ru: 'Топографо-геодезические работы и съёмка',
      tj: 'Корҳои топографӣ-геодезӣ ва аксбардорӣ',
      en: 'Topographic and geodetic surveying',
    },
    description: {
      ru: 'Создание опорных сетей, топосъёмка 1:500–1:5000, трассирование ЛЭП и дорог.',
      tj: 'Сохтани шабакаҳои такягоҳӣ, аксбардории топографӣ 1:500–1:5000, пайгирии ХИЭ ва роҳҳо.',
      en: 'Control networks creation, 1:500–1:5000 topographic mapping, power lines and road routing.',
    },
    imageUrl: '/images/services/geodeziya-services-main.webp',
    normativeBase: [
      {
        code: 'ГОСТ 22268-76',
        title: {
          ru: 'Геодезия. Термины и определения',
          tj: 'Геодезия. Истилоҳот ва тавсифот',
          en: 'Geodesy. Terms and definitions',
        },
      },
      {
        code: 'СП 11-104-97',
        title: {
          ru: 'Инженерно-геодезические изыскания',
          tj: 'Таҳқиқоти муҳандисӣ-геодезӣ',
          en: 'Engineering geodetic surveys',
        },
      },
      {
        code: 'ГКИНП-02-033-82',
        title: {
          ru: 'Инструкция по топографической съёмке',
          tj: 'Дастурамал барои аксбардории топографӣ',
          en: 'Instructions for topographic survey',
        },
      },
    ],
    equipment: [
      {
        name: { ru: 'Тахеометры Leica FlexLine', tj: 'Тахеометрҳои Leica FlexLine', en: 'Leica FlexLine Total Stations' },
        spec: { ru: 'ВЫСОКОТОЧНЫЕ ИЗМЕРЕНИЯ ОСЕЙ', tj: 'АНДОЗАГИРИИ ДАҚИҚИ ТИРҲО', en: 'HIGH-PRECISION AXIS MEASUREMENT' },
      },
      {
        name: { ru: 'Трассоискатели Leica Digicat', tj: 'Трассоҷӯякҳои Leica Digicat', en: 'Leica Digicat Cable Locators' },
        spec: { ru: 'ПОИСК ПОДЗЕМНЫХ КОММУНИКАЦИЙ', tj: 'ҶУСТУҶӮИ КОММУНИКАТСИЯҲОИ ЗЕРИЗАМИНӢ', en: 'UNDERGROUND UTILITY LOCATION' },
      },
      {
        name: { ru: 'GNSS-комплекс Leica', tj: 'Комплекси GNSS Leica', en: 'Leica GNSS System' },
        spec: {
          ru: 'СПУТНИКОВОЕ ПОЗИЦИОНИРОВАНИЕ САНТИМЕТРОВОЙ ТОЧНОСТИ',
          tj: 'МАВҚЕЪЁБИИ СУНЪИИ ДАҚИҚИИ САНТИМЕТРӢ',
          en: 'CENTIMETER-ACCURACY SATELLITE POSITIONING',
        },
      },
      {
        name: { ru: 'Плоттер HP DesignJet', tj: 'Плоттери HP DesignJet', en: 'HP DesignJet Plotter' },
        spec: { ru: 'ШИРОКОФОРМАТНАЯ ПЕЧАТЬ ПЛАНОВ', tj: 'ЧОПИ ВАСЕЪФОРМАТИ НАҚШАҲО', en: 'LARGE FORMAT PLAN PRINTING' },
      },
    ],
    workflow: [
      {
        step: '01',
        title: { ru: 'Опорная сеть', tj: 'Шабакаи такягоҳӣ', en: 'Control network' },
        description: {
          ru: 'Привязка к государственным геодезическим реперам.',
          tj: 'Вобастакунӣ ба реперҳои геодезии давлатӣ.',
          en: 'Tying into state geodetic benchmarks.',
        },
      },
      {
        step: '02',
        title: { ru: 'Топосъёмка', tj: 'Аксбардории топографӣ', en: 'Topographic survey' },
        description: {
          ru: 'Съемка рельефа, зданий и подземных инженерных сетей.',
          tj: 'Аксбардории релеф, биноҳо ва шабакаҳои зеризаминӣ.',
          en: 'Relief, building, and underground utility mapping.',
        },
      },
      {
        step: '03',
        title: { ru: 'Трассирование', tj: 'Пайгирии шоҳроҳҳо', en: 'Route tracing' },
        description: {
          ru: 'Согласование и вынос линейных сооружений (ЛЭП, автодороги).',
          tj: 'Мувофиқасозӣ ва гузаронидани иншооти хаттӣ (ХИЭ, роҳҳо).',
          en: 'Alignment and layout of linear facilities (power lines, roads).',
        },
      },
      {
        step: '04',
        title: { ru: 'Топоплан', tj: 'Нақшаи топографӣ', en: 'Topographic plan' },
        description: {
          ru: 'Создание цифровой модели местности в масштабе 1:500 – 1:5000.',
          tj: 'Сохтани модели рақамии маҳал дар миқёси 1:500 – 1:5000.',
          en: 'Digital terrain model creation in 1:500 – 1:5000 scales.',
        },
      },
    ],
  },
  {
    id: 3,
    number: '03 / 07',
    category: 'hydrogeology',
    categoryLabel: {
      ru: 'Гидрогеология',
      tj: 'Гидрогеология',
      en: 'Hydrogeology',
    },
    title: {
      ru: 'Гидрогеологические исследования и бурение скважин',
      tj: 'Таҳқиқоти гидрогеологӣ ва пармакунии чоҳҳо',
      en: 'Hydrogeological studies and water well drilling',
    },
    description: {
      ru: 'Поиски подземных вод, кустовые откачки, монтаж пьезометров и расчет водопритоков.',
      tj: 'Ҷустуҷӯи обҳои зеризаминӣ, обкашии дастаӣ, насби пьезометрҳо ва ҳисоби воридшавии об.',
      en: 'Groundwater exploration, pumping tests, piezometer installation, and water inflow calculations.',
    },
    imageUrl: '/images/services/gidrogeologiya-services-main.webp',
    normativeBase: [
      {
        code: 'СП 11-108-98',
        title: {
          ru: 'Инженерно-гидрогеологические изыскания',
          tj: 'Таҳқиқоти муҳандисӣ-гидрогеологӣ',
          en: 'Engineering hydrogeological surveys',
        },
      },
      {
        code: 'ГОСТ 23278-2014',
        title: {
          ru: 'Грунты. Методы полевых испытаний проницаемости',
          tj: 'Хокҳо. Усулҳои озмоиши саҳроии гузарандагӣ',
          en: 'Soils. Field permeability testing methods',
        },
      },
    ],
    equipment: [
      {
        name: { ru: 'Буровые станки УКС-22М / ЗИФ', tj: 'Станокҳои пармакунии УКС-22М / ЗИФ', en: 'UKS-22M / ZIF Drilling Rigs' },
        spec: { ru: 'БУРЕНИЕ ВОДОЗАБОРНЫХ СКВАЖИН ДО 500 ММ', tj: 'ПАРМАКУНИИ ЧОҲҲОИ ОБГИРИИ ТО 500 ММ', en: 'WATER WELL DRILLING UP TO 500 MM' },
      },
      {
        name: { ru: 'Пьезометрическая сеть КИА', tj: 'Шабакаи пьезометририи КИА', en: 'KIA Piezometric Network' },
        spec: { ru: 'МОНИТОРИНГ УРОВНЯ ВОД НА ГЭС', tj: 'МОНИТОРИНГИ САТҲИ ОБ ДАР НОБ', en: 'HPP WATER LEVEL MONITORING' },
      },
      {
        name: { ru: 'Комплекс опытных откачек', tj: 'Маҷмааи обкашии озмоишӣ', en: 'Pumping Test System' },
        spec: { ru: 'ИЗМЕРЕНИЕ ФИЛЬТРАЦИИ И ДЕБИТА', tj: 'АНДОЗАГИРИИ ФИЛТРАТСИЯ ВА ДЕБИТ', en: 'FILTRATION AND FLOW RATE MEASUREMENT' },
      },
    ],
    workflow: [
      {
        step: '01',
        title: { ru: 'Бурение', tj: 'Пармакунӣ', en: 'Drilling' },
        description: {
          ru: 'Проходка разведочно-эксплуатационных скважин на воду.',
          tj: 'Пармакунии чоҳҳои ҷустуҷӯӣ-истифодабарии об.',
          en: 'Exploration and production water well drilling.',
        },
      },
      {
        step: '02',
        title: { ru: 'Опытные откачки', tj: 'Обкашии озмоишӣ', en: 'Pumping tests' },
        description: {
          ru: 'Проведение кустовых откачек для расчета коэффициента фильтрации.',
          tj: 'Гузаронидани обкашии дастаӣ барои ҳисоби коэффитсиенти филтратсия.',
          en: 'Conducting pumping tests to calculate filtration coefficient.',
        },
      },
      {
        step: '03',
        title: { ru: 'Химанализ', tj: 'Таҳлили химиявӣ', en: 'Chemical analysis' },
        description: {
          ru: 'Лабораторная оценка качества и коррозионной агрессивности воды.',
          tj: 'Баҳодиҳии лаборатории сифат ва хӯрдашавии об.',
          en: 'Laboratory assessment of water quality and corrosiveness.',
        },
      },
      {
        step: '04',
        title: { ru: 'Расчёт запасов', tj: 'Ҳисоби захираҳо', en: 'Reserve calculation' },
        description: {
          ru: 'Оформление гидрогеологического заключения и паспорта скважины.',
          tj: 'Тартибдиҳии хулосаи гидрогеологӣ ва паспорти чоҳ.',
          en: 'Hydrogeological report and well passport issuance.',
        },
      },
    ],
  },
  {
    id: 4,
    number: '04 / 07',
    category: 'seismic',
    categoryLabel: {
      ru: 'Сейсмология',
      tj: 'Сейсмология',
      en: 'Seismology',
    },
    title: {
      ru: 'Сейсмическое микрорайонирование (СМР)',
      tj: 'Районбандии хурди сейсмикӣ (РХС)',
      en: 'Seismic microzonation (SMR)',
    },
    description: {
      ru: 'Оценка сейсмичности площадок, измерение скоростей волн Vs30 и сейсморазведка МПВ.',
      tj: 'Баҳодиҳии сейсмикии майдонҳо, андозагирии суръати мавҷҳои Vs30 ва сейсморазведкаи МПВ.',
      en: 'Site seismicity evaluation, Vs30 shear wave velocity measurement, and refraction seismics.',
    },
    imageUrl: '/images/services/seismologiya-services-main.webp',
    normativeBase: [
      {
        code: 'МСН 2.02-02-2000',
        title: {
          ru: 'Строительство в сейсмических районах РТ',
          tj: 'Сохтмон дар минтақаҳои сейсмикии ҶТ',
          en: 'Construction in seismic regions of RT',
        },
      },
      {
        code: 'СП 14.13330.2018',
        title: {
          ru: 'Сейсмостойкое строительство',
          tj: 'Сохтмони ба сейсмикӣ муқовиматкунанда',
          en: 'Earthquake resistant construction',
        },
      },
    ],
    equipment: [
      {
        name: { ru: 'Сейсмостанция УКС-22М', tj: 'Сейсмостансияи УКС-22М', en: 'UKS-22M Seismograph' },
        spec: {
          ru: 'МНОГОКАНАЛЬНАЯ СЕЙСМОРАЗВЕДКА МПВ',
          tj: 'СЕЙСМОРАЗВЕДКАИ СЕРКАНАЛИИ МПВ',
          en: 'MULTICHANNEL REFRACTION SEISMIC EXPLORATION',
        },
      },
      {
        name: { ru: 'Измерительный комплекс микросейсм', tj: 'Комплекси андозагирии микросейсмҳо', en: 'Microseism Measuring System' },
        spec: {
          ru: 'ОЦЕНКА РЕЗОНАНСНЫХ СВОЙСТВ ГРУНТА',
          tj: 'БАҲОДИҲИИ ХУСУСИЯТҲОИ РЕЗОНАНСИИ ХОК',
          en: 'SOIL RESONANCE PROPERTY EVALUATION',
        },
      },
    ],
    workflow: [
      {
        step: '01',
        title: { ru: 'Сейсморазведка', tj: 'Сейсморазведка', en: 'Seismic survey' },
        description: {
          ru: 'Измерение скоростей продольных и поперечных волн (Vs30).',
          tj: 'Андозагирии суръати мавҷҳои дарозрӯя ва кӯндаланг (Vs30).',
          en: 'Measurement of longitudinal and shear wave velocities (Vs30).',
        },
      },
      {
        step: '02',
        title: { ru: 'Микросейсмы', tj: 'Микросейсмҳо', en: 'Microseisms' },
        description: {
          ru: 'Регистрация микросейсмических колебаний площадки.',
          tj: 'Бақайдгирии лаппишҳои микросейсмикии майдон.',
          en: 'Registration of site microseismic vibrations.',
        },
      },
      {
        step: '03',
        title: { ru: 'Расчёт балльности', tj: 'Ҳисоби баллӣ', en: 'Intensity calculation' },
        description: {
          ru: 'Определение приращения сейсмической интенсивности.',
          tj: 'Муайян кардани афзоиши шиддатнокии сейсмикӣ.',
          en: 'Determination of seismic intensity increment.',
        },
      },
      {
        step: '04',
        title: { ru: 'Карта СМР', tj: 'Харитаи РХС', en: 'SMR Map' },
        description: {
          ru: 'Составление итоговой карты сейсмического микрорайонирования.',
          tj: 'Тартибдиҳии харитаи ниҳоии районбандии хурди сейсмикӣ.',
          en: 'Compilation of the final seismic microzonation map.',
        },
      },
    ],
  },
  {
    id: 5,
    number: '05 / 07',
    category: 'lab',
    categoryLabel: {
      ru: 'Лаборатория',
      tj: 'Лаборатория',
      en: 'Laboratory',
    },
    title: {
      ru: 'Испытательная лаборатория грунтов и вод',
      tj: 'Лабораторияи озмоишии хок ва об',
      en: 'Soil and water testing laboratory',
    },
    description: {
      ru: 'Испытания на прессах Tecnotest и ELE: компрессия, сдвиг, химический анализ компонентов.',
      tj: 'Озмоишҳо дар прессҳои Tecnotest ва ELE: фишурдашавӣ, лағзиш, таҳлили химиявӣ.',
      en: 'Testing on Tecnotest and ELE equipment: compression, shear, chemical analysis.',
    },
    imageUrl: '/images/services/laboratoriya-services-main.webp',
    normativeBase: [
      {
        code: 'ISO/IEC 17025',
        title: {
          ru: 'Общие требования к компетентности испытательных лабораторий',
          tj: 'Талаботи умумӣ ба салоҳияти лабораторияҳои озмоишӣ',
          en: 'General requirements for the competence of testing laboratories',
        },
      },
      {
        code: 'ГОСТ 12071-2014',
        title: {
          ru: 'Грунты. Отбор, упаковка и хранение образцов',
          tj: 'Хокҳо. Интихоб, бастабандӣ ва нигоҳдории намунаҳо',
          en: 'Soils. Sampling, packaging, and storage of samples',
        },
      },
      {
        code: 'ГОСТ 5180-2015',
        title: {
          ru: 'Определение физических характеристик грунтов',
          tj: 'Муайян кардани тавсифоти физикии хокҳо',
          en: 'Determination of soil physical characteristics',
        },
      },
    ],
    equipment: [
      {
        name: { ru: 'Пресс Tecnotest Modena', tj: 'Пресси Tecnotest Modena', en: 'Tecnotest Modena Press' },
        spec: {
          ru: 'АВТОМАТИЗИРОВАННОЕ СЖАТИЕ И СДВИГ',
          tj: 'ФИШУРДАШАВӢ ВА ЛАҒЗИШИ АВТОМАТИЗОНИДАШУДА',
          en: 'AUTOMATED COMPRESSION AND SHEAR',
        },
      },
      {
        name: { ru: 'Стенды ELE International', tj: 'Стендҳои ELE International', en: 'ELE International Testing Rigs' },
        spec: {
          ru: 'ТРЕХОСНОЕ СЖАТИЕ И CBR-ТЕСТЫ',
          tj: 'ФИШУРДАШАВИИ СЕПЕЧА ВА ОЗМОИШҲОИ CBR',
          en: 'TRIAXIAL COMPRESSION AND CBR TESTS',
        },
      },
      {
        name: { ru: 'Mechanical Shaker ELE', tj: 'Mechanical Shaker ELE', en: 'Mechanical Shaker ELE' },
        spec: {
          ru: 'МЕХАНИЧЕСКИЙ ГРАНУЛОМЕТРИЧЕСКИЙ АНАЛИЗ',
          tj: 'ТАҲЛИЛИ МЕХАНИКИИ ГРАНУЛОМЕТРӢ',
          en: 'MECHANICAL SIEVE SHAKER ANALYSIS',
        },
      },
    ],
    workflow: [
      {
        step: '01',
        title: { ru: 'Приём монолитов', tj: 'Қабули монолитҳо', en: 'Sample receipt' },
        description: {
          ru: 'Регистрация, парафинирование и проверка структуры образцов.',
          tj: 'Бақайдгирӣ, парафинпӯшӣ ва санҷиши сохтори намунаҳо.',
          en: 'Registration, waxing, and sample structure inspection.',
        },
      },
      {
        step: '02',
        title: { ru: 'Компрессия', tj: 'Фишурдашавӣ', en: 'Compression' },
        description: {
          ru: 'Испытания на просадочность и сжимаемость в одометрах.',
          tj: 'Озмоишҳо барои фурӯнишинӣ ва фишурдашавӣ дар одометрҳо.',
          en: 'Collapsibility and compressibility testing in oedometers.',
        },
      },
      {
        step: '03',
        title: { ru: 'Сдвиг', tj: 'Лағзиш', en: 'Shear' },
        description: {
          ru: 'Определение угла внутреннего трения и сцепления.',
          tj: 'Муайян кардани кунҷи соиши дохилӣ ва часпакӣ.',
          en: 'Determination of internal friction angle and cohesion.',
        },
      },
      {
        step: '04',
        title: { ru: 'Протокол', tj: 'Протокол', en: 'Test report' },
        description: {
          ru: 'Выдача аккредитованного паспорта физико-механических свойств.',
          tj: 'Додани паспорти эътирофшудаи хусусиятҳои физикию механикӣ.',
          en: 'Issuance of an accredited physical-mechanical test certificate.',
        },
      },
    ],
  },
  {
    id: 6,
    number: '06 / 07',
    category: 'ecology',
    categoryLabel: {
      ru: 'Экология',
      tj: 'Экология',
      en: 'Ecology',
    },
    title: {
      ru: 'Инженерно-экологические изыскания и ОВОС',
      tj: 'Таҳқиқоти муҳандисӣ-экологӣ ва БЪТЗ',
      en: 'Environmental engineering surveys and EIA',
    },
    description: {
      ru: 'Оценка состояния экосистем, радиационный мониторинг, исследование почв и воздуха.',
      tj: 'Баҳодиҳии ҳолати экосистемаҳо, мониторинги радиатсионӣ, таҳқиқи хок ва ҳаво.',
      en: 'Ecosystem evaluation, radiation monitoring, soil and air quality testing.',
    },
    imageUrl: '/images/services/ecologiya-services-main.webp',
    normativeBase: [
      {
        code: 'СП 11-102-97',
        title: {
          ru: 'Инженерно-экологические изыскания для строительства',
          tj: 'Таҳқиқоти муҳандисӣ-экологӣ барои сохтмон',
          en: 'Environmental engineering surveys for construction',
        },
      },
      {
        code: 'Закон РТ «Об охране природы»',
        title: {
          ru: 'Нормативы экологической безопасности Таджикистана',
          tj: 'Меъёрҳои бехатарии экологии Тоҷикистон',
          en: 'Environmental safety standards of Tajikistan',
        },
      },
    ],
    equipment: [
      {
        name: { ru: 'Дозиметр-радиометр', tj: 'Дозиметр-радиометр', en: 'Dosimeter-radiometer' },
        spec: { ru: 'ГАММА-СЪЁМКА И ИЗМЕРЕНИЕ РАДОНА', tj: 'АКСБАРДОРИИ ГАММА ВА АНДОЗАГИРИИ РАДОН', en: 'GAMMA SURVEY AND RADON MEASUREMENT' },
      },
      {
        name: { ru: 'Пробоотборники почвы', tj: 'Намунабардорҳои хок', en: 'Soil samplers' },
        spec: {
          ru: 'ХИМИКО-БАКТЕРИОЛОГИЧЕСКИЙ ЗАБОР',
          tj: 'НАМУНАБАРДОРИИ ХИМИЯВИЮ БАКТЕРИОЛОГӢ',
          en: 'CHEMICAL AND BACTERIOLOGICAL SAMPLING',
        },
      },
    ],
    workflow: [
      {
        step: '01',
        title: { ru: 'Радиация', tj: 'Радиатсия', en: 'Radiation' },
        description: {
          ru: 'Гамма-съемка территории и контроль выделения радона.',
          tj: 'Аксбардории гаммаи ҳудуд ва назорати хориҷшавии радон.',
          en: 'Gamma survey of territory and radon flux control.',
        },
      },
      {
        step: '02',
        title: { ru: 'Отбор проб', tj: 'Намунабардорӣ', en: 'Sampling' },
        description: {
          ru: 'Забор образцов почвы, поверхностных вод и атмосферного воздуха.',
          tj: 'Гирифтани намунаҳои хок, обҳои рӯизаминӣ ва ҳавои атмосфера.',
          en: 'Sampling of soil, surface water, and ambient air.',
        },
      },
      {
        step: '03',
        title: { ru: 'Камеральная оценка', tj: 'Баҳодиҳии камералӣ', en: 'Desk evaluation' },
        description: {
          ru: 'Оценка техногенного загрязнения и устойчивости среды.',
          tj: 'Баҳодиҳии ифлосшавии техногенӣ ва устувории муҳит.',
          en: 'Assessment of technogenic pollution and environmental stability.',
        },
      },
      {
        step: '04',
        title: { ru: 'Раздел ОВОС', tj: 'Бахши БЪТЗ', en: 'EIA Section' },
        description: {
          ru: 'Разработка рекомендаций по природоохранным мероприятиям.',
          tj: 'Таҳияи тавсияҳо барои тадбирҳои ҳифзи табиат.',
          en: 'Development of environmental protection recommendations.',
        },
      },
    ],
  },
  {
    id: 7,
    number: '07 / 07',
    category: 'hydrometeorology',
    categoryLabel: {
      ru: 'Гидрометеорология',
      tj: 'Гидрометеорология',
      en: 'Hydrometeorology',
    },
    title: {
      ru: 'Инженерно-гидрометеорологические изыскания',
      tj: 'Таҳқиқоти муҳандисӣ-гидрометеорологӣ',
      en: 'Hydrometeorological engineering surveys',
    },
    description: {
      ru: 'Наблюдение за водными объектами, климатом, расчёт стоков и мониторинг опасных процессов.',
      tj: 'Мушоҳидаи объектҳои обӣ, иқлим, ҳисоби ҷараён ва мониторинги равандҳои хавфнок.',
      en: 'Monitoring of water bodies, climate, run-off calculations, and hazard monitoring.',
    },
    imageUrl: '/images/services/gidrometerologiya-services-main.webp',
    normativeBase: [
      {
        code: 'СП 11-103-97',
        title: {
          ru: 'Инженерно-гидрометеорологические изыскания для строительства',
          tj: 'Таҳқиқоти муҳандисӣ-гидрометеорологӣ барои сохтмон',
          en: 'Hydrometeorological engineering surveys for construction',
        },
      },
      {
        code: 'ГОСТ 19179-73',
        title: {
          ru: 'Гидрология суши. Термины и определения',
          tj: 'Гидрологияи хушкӣ. Истилоҳот ва тавсифот',
          en: 'Hydrology of land. Terms and definitions',
        },
      },
    ],
    equipment: [
      {
        name: { ru: 'Гидрометрические вертушки', tj: 'Паракҳои гидрометрӣ', en: 'Current meters' },
        spec: { ru: 'ИЗМЕРЕНИЕ СКОРОСТИ И РАСХОДА ТЕЧЕНИЯ', tj: 'АНДОЗАГИРИИ СУРЪАТ ВА САРФИ ҶАРАЁН', en: 'FLOW VELOCITY AND DISCHARGE MEASUREMENT' },
      },
      {
        name: { ru: 'Автоматические метеостанции', tj: 'Истгоҳҳои автоматии метеорологӣ', en: 'Automatic weather stations' },
        spec: { ru: 'МОНИТОРИНГ ОСАДКОВ И ТЕМПЕРАТУРЫ', tj: 'МОНИТОРИНГИ БОРИШОТ ВА ДАРАҶАИ ҲАРОРАТ', en: 'PRECIPITATION AND TEMPERATURE MONITORING' },
      },
      {
        name: { ru: 'Ультразвуковые эхолоты', tj: 'Эхолотҳои ултрасадоӣ', en: 'Ultrasonic echo sounders' },
        spec: { ru: 'ПРОМЕРЫ ГЛУБИН И ПРОФИЛИРОВАНИЕ ДНА', tj: 'АНДОЗАГИРИИ ЧУҚУРӢ ВА ПРОФИЛКУНИИ ТАҲИ ОБ', en: 'DEPTH SOUNDING AND BOTTOM PROFILING' },
      },
    ],
    workflow: [
      {
        step: '01',
        title: { ru: 'Рекогносцировка', tj: 'Разведкаи пешакӣ', en: 'Reconnaissance' },
        description: {
          ru: 'Обследование бассейна реки, выявление селевых и лавиноопасных очагов.',
          tj: 'Таҳқиқи ҳавзаи дарё, муайян кардани манбаъҳои сел ва тарма.',
          en: 'River basin survey, identification of mudflow and avalanche hazards.',
        },
      },
      {
        step: '02',
        title: { ru: 'Гидрометрия', tj: 'Гидрометрия', en: 'Hydrometry' },
        description: {
          ru: 'Измерение уровней, скоростей течения и забор проб воды на мутность.',
          tj: 'Андозагирии сатҳ, суръати ҷараён ва намунабардории об.',
          en: 'Measurement of water levels, flow velocities, and turbidity sampling.',
        },
      },
      {
        step: '03',
        title: { ru: 'Климатология', tj: 'Климатология', en: 'Climatology' },
        description: {
          ru: 'Сбор и обработка метеорологических данных за многолетний период.',
          tj: 'Ҷамъоварӣ ва коркарди маълумоти метеорологӣ барои давраи бисёрсола.',
          en: 'Long-term meteorological data collection and processing.',
        },
      },
      {
        step: '04',
        title: { ru: 'Расчётный отчёт', tj: 'Ҳисоботи ҳисобӣ', en: 'Calculation report' },
        description: {
          ru: 'Определение максимальных расходов воды, уровней паводков и зоны рисков.',
          tj: 'Муайян кардани сарфи максималии об, сатҳи обхезӣ ва минтақаҳои хавф.',
          en: 'Determination of peak discharges, flood levels, and risk zones.',
        },
      },
    ],
  },
];

export default SERVICES_DATA;