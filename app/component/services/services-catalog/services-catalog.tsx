import { useSearchParams } from 'react-router';

import classes from './services-catalog.module.css';
import Container from '~/component/common/container/container';
import SectionHeader from '~/component/common/section-header/section-header';
import ServiceCard from '~/component/common/service-card/service-card';
import { SERVICE_CATEGORY_TAB, SERVICES_DATA } from '~/constants/services';

import CategoryTabs from '~/component/common/category-tabs/category-tabs';
import CtaSection from '~/component/common/cta-section/cta-section';
import { PagePaths } from '~/constants/navigation';
import { useEffect, useRef, useState } from 'react';
import SliderControls from '~/component/common/slider-controls/slider-controls';
import { useLang } from '~/context/language-context';
import { t } from '~/constants/translations';

const ServiceCatalog = () => {
  const [searchParams] = useSearchParams();
  const currentCategory = searchParams.get('category') || 'all';

  const containerRef = useRef<HTMLDivElement>(null);
  const [isPrevDisabled, setIsPrevDisabled] = useState(true);
  const [isNextDisabled, setIsNextDisabled] = useState(false);
  const { lang } = useLang();

  const filteredServices =
    currentCategory === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((item) => item.category === currentCategory);

  function handleScroll() {
    if (!containerRef.current) {
      return;
    }

    const scrollLeft = containerRef.current.scrollLeft;
    const clientWidth = containerRef.current.clientWidth;
    const scrollWidth = containerRef.current.scrollWidth;

    if (scrollLeft <= 5) {
      setIsPrevDisabled(true);
    } else {
      setIsPrevDisabled(false);
    }
    if (scrollLeft + clientWidth >= scrollWidth - 5) {
      setIsNextDisabled(true);
    } else {
      setIsNextDisabled(false);
    }
  }

  useEffect(() => {
    handleScroll();
  }, []);

  function handleNext() {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: containerRef.current.clientWidth, behavior: 'smooth' });
    }
  }

  function handlePrev() {
    if (containerRef.current) {
      containerRef.current.scrollBy({
        left: -containerRef.current.clientWidth,
        behavior: 'smooth',
      });
    }
  }

  return (
    <section className={classes.section}>
      <Container>
        <SectionHeader
          titleAs="h2"
          subTitle={t('services_catalog.subtitle', lang)}
          title={t('services_catalog.title', lang)}
          description={t('services_catalog.description', lang)}>
          <CategoryTabs tabs={SERVICE_CATEGORY_TAB} />
        </SectionHeader>

        <div className={classes.slider_wrapper}>
          <div className={classes.slider_container} ref={containerRef} onScroll={handleScroll}>
            <ul className={classes.slider_track}>
              {filteredServices.map((service) => (
                <li key={service.id} className={classes.slider_item}>
                  <ServiceCard item={service} />
                </li>
              ))}
            </ul>
          </div>
          <SliderControls
            onPrev={handlePrev}
            onNext={handleNext}
            isPrevDisabled={isPrevDisabled}
            isNextDisabled={isNextDisabled}
            className={classes.nav_controls}
          />
        </div>
      </Container>
      <CtaSection
        title={t('services_catalog.cta_title', lang)}
        description={t('services_catalog.cta_description', lang)}
        ctaCopy={t('services_catalog.cta_btn', lang)}
        ctaUrl={PagePaths.Contacts}
      />
    </section>
  );
};

export default ServiceCatalog;
