import { useSearchParams } from 'react-router';

import Container from '~/component/common/container/container';
import classes from './projects-catalog.module.css';
import SectionHeader from '~/component/common/section-header/section-header';
import PROJECT_DATA, { PROJECT_CATEGORY_TAB } from '~/constants/projects';
import ProjectCard from '~/component/common/project-card/project-card';
import CategoryTabs from '~/component/common/category-tabs/category-tabs';
import CtaSection from '~/component/common/cta-section/cta-section';
import { PagePaths } from '~/constants/navigation';

const ProjectsCatalog = () => {
  const [searchParams] = useSearchParams();
  const currentCategory = searchParams.get('category') || 'all';

  const filteredProjects =
    currentCategory === 'all'
      ? PROJECT_DATA
      : PROJECT_DATA.filter((item) => item.category === currentCategory);

  return (
    <section className={classes.section}>
      <Container>
        <SectionHeader
          titleAs="h2"
          subTitle="Портфолио · 4 ключевых направления"
          title="Эмпирические доказательства компетенции"
          description="Дороги в горах, мосты через реки, высотные здания и промышленные комплексы — каждый объект подтверждает точность и надёжность выполненных изысканий."></SectionHeader>

        <CategoryTabs tabs={PROJECT_CATEGORY_TAB} />

        <ul className={classes.project_wrapper}>
          {filteredProjects.map((project) => (
            <li key={project.id}>
              <ProjectCard item={project}></ProjectCard>
            </li>
          ))}
        </ul>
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
