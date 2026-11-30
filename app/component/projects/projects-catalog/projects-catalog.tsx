import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';

import CategoryTabs from '~/component/common/category-tabs/category-tabs';
import Container from '~/component/common/container/container';
import CtaSection from '~/component/common/cta-section/cta-section';
import ProjectCard from '~/component/common/project-card/project-card';
import SectionHeader from '~/component/common/section-header/section-header';
import SliderControls from '~/component/common/slider-controls/slider-controls';
import { PagePaths } from '~/constants/navigation';
import { PROJECT_CATEGORY_TAB } from '~/constants/projects';
import { getLocalized, t, type LocalizedText } from '~/constants/translations';
import { useLang } from '~/context/language-context';
import { getProjects } from '~/services/projects.service';
import type { ProjectItem } from '~/types/project';

import classes from './projects-catalog.module.css';

const CATALOG_MESSAGES: Record<'loading' | 'empty' | 'error' | 'retry', LocalizedText> = {
  loading: {
    ru: 'Загрузка проектов...',
    tj: 'Боргирии лоиҳаҳо...',
    en: 'Loading projects...',
  },
  empty: {
    ru: 'В выбранной категории пока нет объектов.',
    tj: 'Дар ин категория ҳоло объектҳо нестанд.',
    en: 'No projects found in this category yet.',
  },
  error: {
    ru: 'Не удалось загрузить список проектов.',
    tj: 'Рӯйхати лоиҳаҳоро бор кардан муяссар нашуд.',
    en: 'Failed to load projects.',
  },
  retry: {
    ru: 'Повторить',
    tj: 'Такрор кардан',
    en: 'Retry',
  },
};

const ProjectsCatalog = () => {
  const [searchParams] = useSearchParams();
  const currentCategory = searchParams.get('category') || 'all';
  const { lang } = useLang();

  const [projects, setProjects] = useState<ProjectItem[]>([]);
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

    getProjects({ lang, pageSize: 100, signal: controller.signal })
      .then((items) => {
        setProjects(items);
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

  const filteredProjects = useMemo(() => {
    if (currentCategory === 'all') {
      return projects;
    }
    return projects.filter((item) => item.category === currentCategory);
  }, [projects, currentCategory]);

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
  }, [filteredProjects, handleScroll]);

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
          subTitle={t('projects_catalog.subtitle', lang)}
          title={t('projects_catalog.title', lang)}
          description={t('projects_catalog.description', lang)}>
          <CategoryTabs tabs={PROJECT_CATEGORY_TAB} />
        </SectionHeader>

        {isLoading && (
          <p role="status">{getLocalized(CATALOG_MESSAGES.loading, lang)}</p>
        )}

        {!isLoading && error && (
          <div role="alert">
            <p>{getLocalized(CATALOG_MESSAGES.error, lang)}</p>
            <button type="button" onClick={() => setReloadKey((prev) => prev + 1)}>
              {getLocalized(CATALOG_MESSAGES.retry, lang)}
            </button>
          </div>
        )}

        {!isLoading && !error && filteredProjects.length === 0 && (
          <p>{getLocalized(CATALOG_MESSAGES.empty, lang)}</p>
        )}

        {!isLoading && !error && filteredProjects.length > 0 && (
          <div className={classes.slider_wrapper}>
            <div
              className={classes.slider_container}
              ref={containerRef}
              onScroll={handleScroll}>
              <ul className={classes.slider_track}>
                {filteredProjects.map((project) => (
                  <li key={project.id} className={classes.slider_item}>
                    <ProjectCard item={project} />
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
        title={t('projects_catalog.cta_title', lang)}
        description={t('projects_catalog.cta_description', lang)}
        ctaCopy={t('projects_catalog.cta_btn', lang)}
        ctaUrl={PagePaths.Contacts}
      />
    </section>
  );
};

export default ProjectsCatalog;