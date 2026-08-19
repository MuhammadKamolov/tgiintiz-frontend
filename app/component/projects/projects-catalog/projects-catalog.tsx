import { useSearchParams } from 'react-router';

import Container from '~/component/common/container/container';
import classes from './projects-catalog.module.css';
import SectionHeader from '~/component/common/section-header/section-header';
import PROJECT_DATA, { PROJECT_CATEGORY_TAB } from '~/constants/projects';
import ProjectCard from '~/component/common/project-card/project-card';
import CategoryTabs from '~/component/common/category-tabs/category-tabs';
import CtaSection from '~/component/common/cta-section/cta-section';
import { PagePaths } from '~/constants/navigation';
import { useEffect, useState } from 'react';
import SliderControls from '~/component/common/slider-controls/slider-controls';

const ProjectsCatalog = () => {
  const [searchParams] = useSearchParams();
  const currentCategory = searchParams.get('category') || 'all';

  const filteredProjects =
    currentCategory === 'all'
      ? PROJECT_DATA
      : PROJECT_DATA.filter((item) => item.category === currentCategory);

  const VISIBLE_COUNT = 4;
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [currentCategory]);

  const handleNext = (max: number) => {
    if (currentIndex < max) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const maxIndex = Math.max(0, filteredProjects.length - VISIBLE_COUNT);

  return (
    <section className={classes.section}>
      <Container>
        <SectionHeader
          titleAs="h2"
          subTitle="Портфолио · 7 ключевых направлений"
          title="Стратегические объекты Республики Таджикистан"
          description="От плотины Рогунской ГЭС и международных аэропортов до высоковольтных ЛЭП и посольских комплексов — полувековой опыт инженерных изысканий для объектов высшей категории сложности."></SectionHeader>

        <CategoryTabs tabs={PROJECT_CATEGORY_TAB} />

        <div className={classes.slider_wrapper}>
          <div className={classes.slider_container}>
            <ul
              className={classes.slider_track}
              style={{ transform: `translateX(-${currentIndex * (100 / VISIBLE_COUNT)}%)` }}>
              {filteredProjects.map((project) => (
                <li key={project.id} className={classes.slider_item}>
                  <ProjectCard item={project} />
                </li>
              ))}
            </ul>
          </div>

          <SliderControls
            onPrev={handlePrev}
            onNext={() => handleNext(maxIndex)}
            isPrevDisabled={currentIndex === 0}
            isNextDisabled={currentIndex >= maxIndex}
            className={classes.nav_controls}
          />
        </div>
      </Container>
      <CtaSection
        title="Полный архив — более 1000 объектов"
        description="Запросите расширенное портфолио по интересующему типу сооружений и региону."
        ctaCopy="Запросить портфолио "
        ctaUrl={PagePaths.Contacts}
      />
    </section>
  );
};

export default ProjectsCatalog;
