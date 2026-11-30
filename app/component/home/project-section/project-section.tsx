import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';

import Container from '~/component/common/container/container';
import ProjectCard from '~/component/common/project-card/project-card';
import SectionHeader from '~/component/common/section-header/section-header';
import SliderControls from '~/component/common/slider-controls/slider-controls';
import { PagePaths } from '~/constants/navigation';
import { getLocalized, t, type LocalizedText } from '~/constants/translations';
import { useLang } from '~/context/language-context';
import { getProjects } from '~/services/projects.service';
import type { ProjectItem } from '~/types/project';

import classes from './project-section.module.css';

const HOME_PROJECTS_LOADING: LocalizedText = {
  ru: 'Загрузка объектов...',
  tj: 'Боргирии объектҳо...',
  en: 'Loading projects...',
};

const ProjectsSection = () => {
  const { lang } = useLang();
  const [featuredProjects, setFeaturedProjects] = useState<ProjectItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const [isPrevDisabled, setIsPrevDisabled] = useState(true);
  const [isNextDisabled, setIsNextDisabled] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);

    getProjects({ lang, page: 1, pageSize: 4, signal: controller.signal })
      .then((items) => {
        setFeaturedProjects(items);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setFeaturedProjects([]);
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
  }, [featuredProjects, handleScroll]);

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

  if (!isLoading && featuredProjects.length === 0) {
    return null;
  }

  return (
    <section className={classes.section}>
      <Container>
        <SectionHeader
          titleAs="h2"
          subTitle={t('project.back_to_portfolio', lang)}
          title={t('home_projects.title', lang)}
          description={t('home_projects.description', lang)}>
          <Link to={PagePaths.Projects} className={classes.all_projects_link}>
            {t('home_projects.all_link', lang)} <span className={classes.arrow}>↗</span>
          </Link>
        </SectionHeader>

        {isLoading ? (
          <p role="status">{getLocalized(HOME_PROJECTS_LOADING, lang)}</p>
        ) : (
          <div className={classes.slider_wrapper}>
            <div
              className={classes.slider_container}
              ref={containerRef}
              onScroll={handleScroll}>
              <ul className={classes.slider_track}>
                {featuredProjects.map((project) => (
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
    </section>
  );
};

export default ProjectsSection;