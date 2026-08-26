import { Link, useParams } from 'react-router';
import Container from '~/component/common/container/container';
import SubTitle from '~/component/common/sub-title/sub-title';
import { PagePaths } from '~/constants/navigation';
import { SERVICES_DATA } from '~/constants/services';
import classes from './service-detail.module.css';
import { useLang } from '~/context/language-context';
import { getLocalized, t } from '~/constants/translations';

const ServiceDetail = () => {
  const { category } = useParams();
  const service = SERVICES_DATA.find((item) => item.category === category);
  const { lang } = useLang();

  if (!service) {
    return (
      <section className={classes.section}>
        <Container>
          <div className={classes.not_found}>
            <h2>{t('service.not_found_title', lang)}</h2>
            <p>{t('service.not_found_desc', lang)}</p>
            <Link to={PagePaths.Services} className={classes.back_btn}>
              ← {t('service.back_to_catalog', lang)}
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className={classes.section}>
      <Container>
        <div className={classes.nav_path}>
          <Link to={PagePaths.Services}>← {t('nav.services', lang)}</Link>
          <span className={classes.slash}>/</span>
          <span className={classes.current_page}>
            {getLocalized(service.categoryLabel, lang).toUpperCase()}
          </span>
        </div>

        <div className={classes.detail_layout}>
          <div className={classes.text_block}>
            <SubTitle>{getLocalized(service.categoryLabel, lang)}</SubTitle>
            <h1>{getLocalized(service.title, lang)}</h1>
            {service.fullDescription && <p>{getLocalized(service.fullDescription, lang)}</p>}
          </div>

          <div className={classes.preview_box}>
            <span className={classes.badge}>
              {getLocalized(service.categoryLabel, lang).toUpperCase()}
            </span>
            <img src={service.imageUrl} alt={getLocalized(service.title, lang)} />
          </div>
        </div>

        <div className={classes.extra_sections}>
          <div className={classes.two_col_grid}>
            {service.normativeBase && service.normativeBase.length > 0 && (
              <div className={classes.normative_block}>
                <SubTitle>{t('service.normative_base', lang)}</SubTitle>
                <div className={classes.normative_list}>
                  {service.normativeBase.map((doc) => (
                    <div key={doc.code} className={classes.normative_item}>
                      <span className={classes.doc_icon}></span>
                      <div>
                        <h4>{doc.code}</h4>
                        <p>{getLocalized(doc.title, lang)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {service.equipment && service.equipment.length > 0 && (
              <div className={classes.equipment_block}>
                <SubTitle>{t('service.equipment', lang)}</SubTitle>
                <div className={classes.equipment_grid}>
                  {service.equipment.map((item, index) => (
                    <div key={index} className={classes.equip_card}>
                      <h4>{getLocalized(item.name, lang)}</h4>
                      <span>{getLocalized(item.spec, lang)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {service.workflow && service.workflow.length > 0 && (
            <div className={classes.workflow_block}>
              <SubTitle>{t('service.workflow', lang)}</SubTitle>
              <div className={classes.workflow_grid}>
                {service.workflow.map((w) => (
                  <div key={w.step} className={classes.workflow_card}>
                    <span className={classes.step_num}>{w.step}</span>
                    <h4>{getLocalized(w.title, lang)}</h4>
                    <p>{getLocalized(w.description, lang)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};

export default ServiceDetail;
