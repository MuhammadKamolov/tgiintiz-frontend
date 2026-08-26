import { useState } from 'react';
import Container from '~/component/common/container/container';
import SectionHeader from '~/component/common/section-header/section-header';
import { VACANCIES_DATA } from '~/constants/vacancies';
import { useLang } from '~/context/language-context';
import { t, getLocalized } from '~/constants/translations';
import type { VacancyItem } from '~/types/vacancy';
import classes from './vacancies-catalog.module.css';

export const VacanciesCatalog = () => {
  const { lang } = useLang();
  const [selectedVacancy, setSelectedVacancy] = useState<VacancyItem | null>(null);

  return (
    <div className={classes.section}>
      <Container>
        <SectionHeader
          titleAs="h1"
          subTitle={t('vacancies.subtitle', lang)}
          title={t('vacancies.title', lang)}
          description={t('vacancies.desc', lang)}
          className={classes.header}
        />

        <div className={classes.grid}>
          {VACANCIES_DATA.map((item) => (
            <div key={item.id} className={classes.card}>
              <div className={classes.card_header}>
                <span className={classes.dept_badge}>{getLocalized(item.department, lang)}</span>
                <span className={classes.type_tag}>{getLocalized(item.type, lang)}</span>
              </div>

              <h3 className={classes.title}>{getLocalized(item.title, lang)}</h3>

              <div className={classes.meta_info}>
                <span className={classes.experience}>{getLocalized(item.experience, lang)}</span>
                <span className={classes.salary}>{getLocalized(item.salary, lang)}</span>
              </div>

              <div className={classes.block}>
                <h4 className={classes.block_title}>{t('vacancies.responsibilities', lang)}</h4>
                <ul className={classes.list}>
                  {item.responsibilities.slice(0, 2).map((resp, i) => (
                    <li key={i}>{getLocalized(resp, lang)}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className={classes.action_btn}
                onClick={() => setSelectedVacancy(item)}>
                {t('vacancies.apply_btn', lang)}
              </button>
            </div>
          ))}
        </div>

        {selectedVacancy && (
          <div className={classes.modal_backdrop} onClick={() => setSelectedVacancy(null)}>
            <div className={classes.modal_box} onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className={classes.close_btn}
                onClick={() => setSelectedVacancy(null)}>
                ✕
              </button>
              <span className={classes.dept_badge}>
                {getLocalized(selectedVacancy.department, lang)}
              </span>
              <h2 className={classes.modal_title}>{getLocalized(selectedVacancy.title, lang)}</h2>

              <div className={classes.modal_content}>
                <div className={classes.modal_section}>
                  <h4>{t('vacancies.responsibilities', lang)}</h4>
                  <ul>
                    {selectedVacancy.responsibilities.map((r, i) => (
                      <li key={i}>{getLocalized(r, lang)}</li>
                    ))}
                  </ul>
                </div>

                <div className={classes.modal_section}>
                  <h4>{t('vacancies.requirements', lang)}</h4>
                  <ul>
                    {selectedVacancy.requirements.map((r, i) => (
                      <li key={i}>{getLocalized(r, lang)}</li>
                    ))}
                  </ul>
                </div>

                <div className={classes.modal_section}>
                  <h4>{t('vacancies.conditions', lang)}</h4>
                  <ul>
                    {selectedVacancy.conditions.map((c, i) => (
                      <li key={i}>{getLocalized(c, lang)}</li>
                    ))}
                  </ul>
                </div>

                <div className={classes.hr_contact_box}>
                  <p>{t('vacancies.send_cv_desc', lang)}</p>
                  <a href="mailto:hr@giintiz.tj" className={classes.hr_email}>
                    hr@giintiz.tj
                  </a>
                  <span className={classes.hr_phone}>+992 (37) 221-74-24</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
};

export default VacanciesCatalog;
