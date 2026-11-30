import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';

import Container from '~/component/common/container/container';
import SectionHeader from '~/component/common/section-header/section-header';
import ServiceCard from '~/component/common/service-card/service-card';
import SliderControls from '~/component/common/slider-controls/slider-controls';
import { PagePaths } from '~/constants/navigation';
import { getLocalized, t, type LocalizedText } from '~/constants/translations';
import { useLang } from '~/context/language-context';
import { getServices } from '~/services/catalog.service';
import type { ServiceItem } from '~/types/service';

import classes from './services-section.module.css';

const HOME_SERVICES_LOADING: LocalizedText = {
  ru: 'Загрузка услуг...',
  tj: 'Боргирии хизматрасониҳо...',
  en: 'Loading services...',
};

const ServicesSection = () => {
  const { lang } = useLang();
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const [isPrevDisabled, setIsPrevDisabled] = useState(true);
  const [isNextDisabled, setIsNextDisabled] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);

    getServices({ lang, signal: controller.signal })
      .then((items) => {
        setServices(items);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setServices([]);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [lang]);

  const handleScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) {
      setIsPrevDisabled(true);
      setIsNextDisabled(true);
      return;
    }

    const { scrollLeft, clientWidth, scrollWidth } = el;
    setIsPrevDisabled(scrollLeft <= 5);
    setIsNextDisabled(scrollLeft + clientWidth >= scrollWidth - 5);
  }, []);

  useEffect(() => {
    containerRef.current?.scrollTo({ left: 0, behavior: 'instant' });
  }, [lang]);

  useEffect(() => {
    handleScroll();
    window.addEventListener('resize', handleScroll);
    return () => window.removeEventListener('resize', handleScroll);
  }, [services, handleScroll]);

  function handleNext() {
    if (containerRef.current) {
      containerRef.current.scrollBy({
        left: containerRef.current.clientWidth,
        behavior: 'smooth',
      });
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

  if (!isLoading && services.length === 0) {
    return null;
  }

  return (
    <section className={classes.section}>
      <Container>
        <SectionHeader
          titleAs="h2"
          subTitle={t('home_services.subtitle', lang)}
          title={t('home_services.title', lang)}
          description={t('home_services.description', lang)}>
          <Link to={PagePaths.Services} className={classes.all_services_link}>
            {t('home_services.all_link', lang)} <span className={classes.arrow}>↗</span>
          </Link>
        </SectionHeader>

        {isLoading ? (
          <output>{getLocalized(HOME_SERVICES_LOADING, lang)}</output>
        ) : (
          <div className={classes.slider_wrapper}>
            <div
              className={classes.slider_container}
              ref={containerRef}
              onScroll={handleScroll}>
              <ul className={classes.slider_track}>
                {services.map((service) => (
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
        )}
      </Container>
    </section>
  );
};

export default ServicesSection;