import type { VacancyItem } from '~/types/vacancy';

export const VACANCIES_DATA: VacancyItem[] = [
  {
    id: 1,
    title: {
      ru: 'Инженер-геолог I категории',
      tj: 'Муҳандис-геологи категорияи I',
      en: 'Category I Geological Engineer',
    },
    department: {
      ru: 'Отдел геологии',
      tj: 'Шуъбаи геология',
      en: 'Geology Department',
    },
    type: {
      ru: 'Полный день / Экспедиции',
      tj: 'Рӯзи пурра / Экспедицияҳо',
      en: 'Full-time / Expeditions',
    },
    experience: {
      ru: 'Опыт от 3 лет',
      tj: 'Таҷриба аз 3 сол',
      en: '3+ years experience',
    },
    salary: {
      ru: 'По результатам собеседования',
      tj: 'Аз рӯи натиҷаи мусоҳиба',
      en: 'Based on interview results',
    },
    responsibilities: [
      {
        ru: 'Организация и проведение полевых геологических изысканий',
        tj: 'Ташкил ва гузаронидани таҳқиқоти геологии саҳроӣ',
        en: 'Organization and conduct of field geological surveys',
      },
      {
        ru: 'Документирование керна буровых скважин и отбор проб',
        tj: 'Ҳуҷҷатгузории керни чоҳҳои пармакунӣ ва намунагирӣ',
        en: 'Core logging of drill holes and soil sampling',
      },
      {
        ru: 'Составление технического отчета по инженерно-геологическим изысканиям',
        tj: 'Тартиб додани ҳисоботи техникӣ оид ба таҳқиқоти муҳандисӣ-геологӣ',
        en: 'Compilation of engineering-geological technical reports',
      },
    ],
    requirements: [
      {
        ru: 'Высшее профильное образование (Геология / Горное дело)',
        tj: 'Маълумоти олии соҳавӣ (Геология / Корҳои конӣ)',
        en: 'Higher degree in Geology or Mining Engineering',
      },
      {
        ru: 'Знание нормативных документов (СНиП, ГОСТ РТ)',
        tj: 'Донистани ҳуҷҷатҳои меъёрӣ (МНиҚ, ГОСТ ҶТ)',
        en: 'Knowledge of regulatory standards (SNiP, GOST)',
      },
    ],
    conditions: [
      {
        ru: 'Официальное трудоустройство по ТК РТ',
        tj: 'Бақайдгирии расмии меҳнатӣ мувофиқи КМ ҶТ',
        en: 'Official employment according to RT Labor Code',
      },
      {
        ru: 'Предоставление полевого снаряжения и спецодежды',
        tj: 'Таъмин намудан бо таҷҳизоти саҳроӣ ва либоси махсус',
        en: 'Field equipment and safety gear provided',
      },
    ],
  },
  {
    id: 2,
    title: {
      ru: 'Инженер-геодезист (GNSS / Leica)',
      tj: 'Муҳандис-геодезист (GNSS / Leica)',
      en: 'Geodetic Engineer (GNSS / Leica)',
    },
    department: {
      ru: 'Отдел геодезии',
      tj: 'Шуъбаи геодезия',
      en: 'Geodesy Department',
    },
    type: {
      ru: 'Полный день',
      tj: 'Рӯзи пурра',
      en: 'Full-time',
    },
    experience: {
      ru: 'Опыт от 2 лет',
      tj: 'Таҷриба аз 2 сол',
      en: '2+ years experience',
    },
    salary: {
      ru: 'По результатам собеседования',
      tj: 'Аз рӯи натиҷаи мусоҳиба',
      en: 'Based on interview results',
    },
    responsibilities: [
      {
        ru: 'Выполнение топографических съемок 1:500 — 1:5000',
        tj: 'Иҷрои бардоштҳои топографии 1:500 — 1:5000',
        en: 'Execution of topographic surveys 1:500 — 1:5000',
      },
      {
        ru: 'Камеральная обработка измерений в Credo / AutoCAD / Civil 3D',
        tj: 'Коркарди камералии андозагириҳо дар Credo / AutoCAD / Civil 3D',
        en: 'Office processing in Credo / AutoCAD / Civil 3D',
      },
    ],
    requirements: [
      {
        ru: 'Опыт работы с GNSS-приемниками и електронными тахеометрами Leica',
        tj: 'Таҷрибаи кор бо қабулкунакҳои GNSS ва тахеометрҳои Leica',
        en: 'Experience with Leica GNSS receivers and total stations',
      },
    ],
    conditions: [
      {
        ru: 'Стабильная заработная плата + премии по итогам объектов',
        tj: 'Маоши устувор + мукофотпулиҳо аз рӯи натиҷаи объектҳо',
        en: 'Competitive salary + project completion bonuses',
      },
    ],
  },
];
