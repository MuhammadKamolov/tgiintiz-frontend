import { useParams, Link } from 'react-router';
import Container from '~/component/common/container/container';
import { PagePaths } from '~/constants/navigation';
import { PROJECT_DATA } from '~/constants/projects';
import classes from './project-detail.module.css';
import ImageSlider from '~/component/common/image-slider/image-slider';
import WorkScope from '~/component/projects/work-scope/work-scope';
import GeologicalSection from '~/component/projects/geological-section/geological-section';
import { useLang } from '~/context/language-context';
import { getLocalized, t } from '~/constants/translations';

export const ProjectDetail = () => {
  const { slug } = useParams();
  const project = PROJECT_DATA.find((item) => item.slug === slug);
  const { lang } = useLang();

  if (!project) {
    return (
      <section className={classes.section}>
        <Container>
          <div className={classes.not_found}>
            <h2>{t('project.not_found_title', lang)}</h2>
            <p>{t('project.not_found_desc', lang)}</p>
            <Link to={PagePaths.Projects} className={classes.back_btn}>
              ← {t('project.back_to_catalog', lang)}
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
          <Link to={PagePaths.Projects}>← {t('project.back_to_portfolio', lang)}</Link>
          <span className={classes.slash}>/</span>
          <span className={classes.current_page}>
            {getLocalized(project.categoryLabel, lang).toUpperCase()}
          </span>
        </div>

        <div className={classes.detail_layout}>
          <div className={classes.text_block}>
            <div className={classes.badges_row}>
              <span className={classes.badge}>{getLocalized(project.categoryLabel, lang)}</span>
              <span className={classes.year_badge}>{project.year}</span>
              {project.status === 'in_progress' && (
                <span className={classes.status_badge}>
                  {getLocalized(project.statusLabel, lang) || t('project.status_in_progress', lang)}
                </span>
              )}
            </div>

            <h1>{getLocalized(project.title, lang)}</h1>
            {project.fullDescription && (
              <p className={classes.description}>{getLocalized(project.fullDescription, lang)}</p>
            )}

            <div className={classes.info_meta}>
              <div className={classes.info_item}>
                <span className={classes.info_label}>{t('project.client', lang)}</span>
                <span className={classes.info_value}>{getLocalized(project.client, lang)}</span>
              </div>
              <div className={classes.info_item}>
                <span className={classes.info_label}>{t('project.location', lang)}</span>
                <span className={classes.info_value}>{getLocalized(project.location, lang)}</span>
              </div>
            </div>
          </div>
          <ImageSlider
            images={project.images || [project.imageUrl]}
            title={getLocalized(project.title, lang)}
          />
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
