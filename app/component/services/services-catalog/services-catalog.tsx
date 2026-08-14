import { useSearchParams } from 'react-router';

import classes from './services-catalog.module.css';
import Container from '~/component/common/container/container';
import SectionHeader from '~/component/common/section-header/section-header';
import ServiceCard from '~/component/common/service-card/service-card';
import { SERVICE_CATEGORY_TAB, SERVICES_DATA } from '~/constants/services';

import CategoryTabs from '~/component/common/category-tabs/category-tabs';
import CtaSection from '~/component/common/cta-section/cta-section';
import { PagePaths } from '~/constants/navigation';

const ServiceCatalog = () => {
  const [searchParams] = useSearchParams();
  const currentCategory = searchParams.get('category') || 'all';

  const filteredServices =
    currentCategory === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((item) => item.category === currentCategory);

  return (
    <section className={classes.section}>
      <Container>
        <SectionHeader
          titleAs="h2"
          subTitle="Каталог услуг · 04 направления"
          title="Научные дисциплины, выверенные как досье"
          description="Каждое направление — это стандартизованный процесс: от полевого обследования до аккредитованного протокола. Выберите дисциплину, чтобы изучить применяемые ГОСТ, оборудование и регламент работ."></SectionHeader>

        <CategoryTabs tabs={SERVICE_CATEGORY_TAB} />

        <ul className={classes.service_wrapper}>
          {filteredServices.map((service) => (
            <li key={service.id}>
              <ServiceCard item={service}></ServiceCard>
            </li>
          ))}
        </ul>
      </Container>
      <CtaSection
        title="Не определились с объёмом изысканий?"
        description="Инженеры института подберут оптимальный комплекс работ под ваш объект и этап проектирования."
        ctaCopy="Получить ТЗ"
        ctaUrl={PagePaths.Contacts}
      />
    </section>
  );
};

export default ServiceCatalog;
