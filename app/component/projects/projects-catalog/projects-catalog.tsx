import { useSearchParams } from 'react-router';

import Container from '~/component/common/container/container';
import classes from './projects-catalog.module.css';
import SectionHeader from '~/component/common/section-header/section-header';
import { PROJECT_CATEGORY_TAB, PROJECT_DATA } from '~/constants/projects';
import ProjectCard from '~/component/common/project-card/project-card';
import CategoryTabs from '~/component/common/category-tabs/category-tabs';
import CtaSection from '~/component/common/cta-section/cta-section';
import { PagePaths } from '~/constants/navigation';
import { useEffect, useRef, useState } from 'react';
import SliderControls from '~/component/common/slider-controls/slider-controls';
import { useLang } from '~/context/language-context';
import { t } from '~/constants/translations';

const ProjectsCatalog = () => {
  const [searchParams] = useSearchParams();
  const currentCategory = searchParams.get('category') || 'all';
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPrevDisabled, setIsPrevDisabled] = useState(true);
  const [isNextDisabled, setIsNextDisabled] = useState(false);
  const { lang } = useLang();

  const filteredProjects =
    currentCategory === 'all'
      ? PROJECT_DATA
      : PROJECT_DATA.filter((item) => item.category === currentCategory);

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
          subTitle={t('projects_catalog.subtitle', lang)}
          title={t('projects_catalog.title', lang)}
          description={t('projects_catalog.description', lang)}>
          <CategoryTabs tabs={PROJECT_CATEGORY_TAB} />
        </SectionHeader>

        <div className={classes.slider_wrapper}>
          <div className={classes.slider_container} ref={containerRef} onScroll={handleScroll}>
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
