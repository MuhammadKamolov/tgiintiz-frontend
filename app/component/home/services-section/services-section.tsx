import { Link } from 'react-router';
import Container from '~/component/common/container/container';
import ServiceCard from '~/component/common/service-card/service-card';
import { PagePaths } from '~/constants/navigation';
import { SERVICES_DATA } from '~/constants/services';
import classes from './services-section.module.css';
import SectionHeader from '~/component/common/section-header/section-header';

const ServicesSection = () => {
  return (
    <section className={classes.section}>
      <Container>
        <SectionHeader
          titleAs="h2"
          subTitle="НАПРАВЛЕНИЯ"
          title="Полный цикл инженерных изысканий"
          description="Четыре специализированных направления, объединённых единой системой качества и
              аккредитованной лабораторной базой.">
          <Link to={PagePaths.Services} className={classes.all_services_link}>
            Все услуги <span className={classes.arrow}>↗</span>
          </Link>
        </SectionHeader>

        <ul className={classes.servicesWrapper}>
          {SERVICES_DATA.map((service) => (
            <li key={service.id}>
              <ServiceCard item={service} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export default ServicesSection;
