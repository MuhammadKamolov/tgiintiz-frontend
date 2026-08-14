import { useParams, Link } from 'react-router';
import Container from '~/component/common/container/container';
import { PagePaths } from '~/constants/navigation';
import PROJECT_DATA from '~/constants/projects';
import classes from './project-detail.module.css';
import ImageSlider from '~/component/common/image-slider/image-slider';
import WorkScope from '~/component/projects/work-scope/work-scope';
import GeologicalSection from '~/component/projects/geological-section/geological-section';

export const ProjectDetail = () => {
  const { slug } = useParams();
  const project = PROJECT_DATA.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className={classes.section}>
        <Container>
          <div className={classes.not_found}>
            <h2>Проект не найден</h2>
            <p>Запрашиваемый объект не найден или был удалён.</p>
            <Link to={PagePaths.Projects} className={classes.back_btn}>
              ← Вернуться в портфолио
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className={classes.section}>
      <Container className={classes.detail_container}>
        <div className={classes.nav_path}>
          <Link to={PagePaths.Projects}>← ПОРТФОЛИО</Link>
          <span className={classes.slash}>/</span>
          <span className={classes.current_page}>{project.categoryLabel.toUpperCase()}</span>
        </div>

        <div className={classes.detail_layout}>
          <div className={classes.text_block}>
            <div className={classes.badges_row}>
              <span className={classes.badge}>{project.categoryLabel}</span>
              <span className={classes.year_badge}>{project.year}</span>
              {project.status === 'in_progress' && (
                <span className={classes.status_badge}>{project.statusLabel || 'В работе'}</span>
              )}
            </div>

            <h1>{project.title}</h1>

            <p className={classes.description}>{project.fullDescription}</p>

            <div className={classes.info_meta}>
              <div className={classes.info_item}>
                <span className={classes.info_label}>Заказчик</span>
                <span className={classes.info_value}>{project.client}</span>
              </div>
              <div className={classes.info_item}>
                <span className={classes.info_label}>Локация</span>
                <span className={classes.info_value}>{project.location}</span>
              </div>
            </div>
          </div>
          <ImageSlider images={project.images || [project.imageUrl]} title={project.title} />
        </div>

        {(project.workScope || project.geologicalSection) && (
          <div className={classes.technical_grid}>
            {project.workScope && <WorkScope items={project.workScope} />}
            {project.geologicalSection && <GeologicalSection items={project.geologicalSection} />}
          </div>
        )}
      </Container>
    </section>
  );
};

export default ProjectDetail;
