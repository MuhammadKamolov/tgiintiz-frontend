import { Link } from 'react-router';

import Container from '~/component/common/container/container';
import { PagePaths } from '~/constants/navigation';
import classes from './project-section.module.css';
import SectionHeader from '~/component/common/section-header/section-header';
import PROJECT_DATA from '~/constants/projects';
import ProjectCard from '~/component/common/project-card/project-card';

const ProjectsSection = () => {
  const featuredProjects = PROJECT_DATA.slice(0, 4);

  return (
    <section className={classes.section}>
      <Container>
        <SectionHeader
          titleAs="h2"
          subTitle="Портфолио"
          title="Объекты государственного значения"
          description="От плотины Рогунской ГЭС и международных аэропортов до высоковольтных ЛЭП — свыше 1000 реализованных проектов по всей стране">
          <Link to={PagePaths.Projects} className={classes.all_projects_link}>
            Все проекты <span className={classes.arrow}>↗</span>
          </Link>
        </SectionHeader>

        <ul className={classes.projectsWrapper}>
          {featuredProjects.map((project) => (
            <li key={project.id}>
              <ProjectCard item={project} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export default ProjectsSection;
