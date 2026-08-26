import { Link } from 'react-router';
import { useEffect, useRef, useState } from 'react';

import Container from '~/component/common/container/container';
import SectionHeader from '~/component/common/section-header/section-header';
import ProjectCard from '~/component/common/project-card/project-card';
import SliderControls from '~/component/common/slider-controls/slider-controls';
import { PagePaths } from '~/constants/navigation';
import { PROJECT_DATA } from '~/constants/projects';

import classes from './project-section.module.css';
import { useLang } from '~/context/language-context';
import { t } from '~/constants/translations';

const ProjectsSection = () => {
  const featuredProjects = PROJECT_DATA.slice(0, 4);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPrevDisabled, setIsPrevDisabled] = useState(true);
  const [isNextDisabled, setIsNextDisabled] = useState(false);
  const { lang } = useLang();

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
          subTitle={t('project.back_to_portfolio', lang)}
          title={t('home_projects.title', lang)}
          description={t('home_projects.description', lang)}>
          <Link to={PagePaths.Projects} className={classes.all_projects_link}>
            {t('home_projects.all_link', lang)} <span className={classes.arrow}>↗</span>
          </Link>
        </SectionHeader>

        <div className={classes.slider_wrapper}>
          <div className={classes.slider_container} ref={containerRef} onScroll={handleScroll}>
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
      </Container>
    </section>
  );
};

export default ProjectsSection;
