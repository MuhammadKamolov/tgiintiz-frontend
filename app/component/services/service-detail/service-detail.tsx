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
      </Container>
    </section>
  );
};

export default ServiceDetail;
