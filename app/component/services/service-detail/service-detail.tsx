import { Link, useParams } from 'react-router';
import Container from '~/component/common/container/container';
import SubTitle from '~/component/common/sub-title/sub-title';
import { PagePaths } from '~/constants/navigation';
import { SERVICES_DATA } from '~/constants/services';
import classes from './service-detail.module.css';

const ServiceDetail = () => {
  const { category } = useParams();
  const service = SERVICES_DATA.find((item) => item.category === category);

  if (!service) {
    return (
      <section className={classes.section}>
        <Container>
          <div className={classes.not_found}>
            <h2>Услуга не найдена</h2>
            <p>Запрашиваемое направление изысканий не существует.</p>
            <Link to={PagePaths.Services} className={classes.back_btn}>
              ← Вернуться в каталог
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
          <Link to={PagePaths.Services}>← Услуги</Link>
          <span className={classes.slash}>/</span>
          <span className={classes.current_page}>{service.categoryLabel.toUpperCase()}</span>
        </div>

        <div className={classes.detail_layout}>
          <div className={classes.text_block}>
            <SubTitle>{`${service.categoryLabel}`}</SubTitle>
            <h1>{service.title}</h1>
            <p>{service.fullDescription}</p>
          </div>

          <div className={classes.preview_box}>
            <span className={classes.badge}>{service.categoryLabel.toUpperCase()}</span>
            <img src={service.imageUrl} alt={service.title} />
          </div>
        </div>

        <div className={classes.extra_sections}>
          <div className={classes.two_col_grid}>
            {service.normativeBase && service.normativeBase.length > 0 && (
              <div className={classes.normative_block}>
                <SubTitle>НОРМАТИВНАЯ БАЗА</SubTitle>
                <div className={classes.normative_list}>
                  {service.normativeBase.map((doc) => (
                    <div key={doc.code} className={classes.normative_item}>
                      <span className={classes.doc_icon}>📄</span>
                      <div>
                        <h4>{doc.code}</h4>
                        <p>{doc.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {service.equipment && service.equipment.length > 0 && (
              <div className={classes.equipment_block}>
                <SubTitle>ОБОРУДОВАНИЕ</SubTitle>
                <div className={classes.equipment_grid}>
                  {service.equipment.map((item) => (
                    <div key={item.name} className={classes.equip_card}>
                      <h4>{item.name}</h4>
                      <span>{item.spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {service.workflow && service.workflow.length > 0 && (
            <div className={classes.workflow_block}>
              <SubTitle>РЕГЛАМЕНТ РАБОТ</SubTitle>
              <div className={classes.workflow_grid}>
                {service.workflow.map((w) => (
                  <div key={w.step} className={classes.workflow_card}>
                    <span className={classes.step_num}>{w.step}</span>
                    <h4>{w.title}</h4>
                    <p>{w.description}</p>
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
