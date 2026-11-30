import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';

import CategoryTabs from '~/component/common/category-tabs/category-tabs';
import Container from '~/component/common/container/container';
import CtaSection from '~/component/common/cta-section/cta-section';
import SectionHeader from '~/component/common/section-header/section-header';
import ServiceCard from '~/component/common/service-card/service-card';
import SliderControls from '~/component/common/slider-controls/slider-controls';
import { PagePaths } from '~/constants/navigation';
import { SERVICE_CATEGORY_TAB } from '~/constants/services';
import { getLocalized, t, type LocalizedText } from '~/constants/translations';
import { useLang } from '~/context/language-context';
import { getServices } from '~/services/catalog.service';
import type { ServiceItem } from '~/types/service';

import classes from './services-catalog.module.css';

const SERVICE_CATALOG_MESSAGES: Record<'loading' | 'empty' | 'error' | 'retry', LocalizedText> = {
  loading: {
    ru: 'Загрузка услуг...',
    tj: 'Боргирии хизматрасониҳо...',
    en: 'Loading services...',
  },
  empty: {
    ru: 'В выбранном направлении пока нет услуг.',
    tj: 'Дар ин самт ҳоло хизматрасониҳо нестанд.',
    en: 'No services found in this direction yet.',
  },
  error: {
    ru: 'Не удалось загрузить каталог услуг.',
    tj: 'Каталоги хизматрасониҳоро бор кардан муяссар нашуд.',
    en: 'Failed to load services catalog.',
  },
  retry: {
    ru: 'Повторить',
    tj: 'Такрор кардан',
    en: 'Retry',
  },
};

const ServiceCatalog = () => {
  const [searchParams] = useSearchParams();
  const currentCategory = searchParams.get('category') || 'all';
  const { lang } = useLang();

  const [services, setServices] = useState<ServiceItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const [isPrevDisabled, setIsPrevDisabled] = useState(true);
  const [isNextDisabled, setIsNextDisabled] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    getServices({ lang, signal: controller.signal })
      .then((items) => {
        setServices(items);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : 'Unknown error');
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [lang, reloadKey]);

  const filteredServices = useMemo(() => {
    if (currentCategory === 'all') {
      return services;
    }
    return services.filter(
      (item) => item.category === currentCategory || item.slug === currentCategory
    );
  }, [services, currentCategory]);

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
  }, [currentCategory, lang]);

  useEffect(() => {
    handleScroll();
    window.addEventListener('resize', handleScroll);
    return () => window.removeEventListener('resize', handleScroll);
  }, [filteredServices, handleScroll]);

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

        {isLoading && (
          <output>{getLocalized(SERVICE_CATALOG_MESSAGES.loading, lang)}</output>
        )}

        {!isLoading && error && (
          <div role="alert">
            <p>{getLocalized(SERVICE_CATALOG_MESSAGES.error, lang)}</p>
            <button type="button" onClick={() => setReloadKey((prev) => prev + 1)}>
              {getLocalized(SERVICE_CATALOG_MESSAGES.retry, lang)}
            </button>
          </div>
        )}

        {!isLoading && !error && filteredServices.length === 0 && (
          <p>{getLocalized(SERVICE_CATALOG_MESSAGES.empty, lang)}</p>
        )}

        {!isLoading && !error && filteredServices.length > 0 && (
          <div className={classes.slider_wrapper}>
            <div
              className={classes.slider_container}
              ref={containerRef}
              onScroll={handleScroll}>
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
        )}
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