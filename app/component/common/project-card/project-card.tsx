import { Link } from 'react-router';
import { PagePaths } from '~/constants/navigation';
import { PROJECT_IN_PROGRESS_LABEL } from '~/constants/projects';
import { getLocalized, t } from '~/constants/translations';
import { useLang } from '~/context/language-context';
import type { ProjectItem } from '~/types/project';
import classes from './project-card.module.css';

type ProjectCardProps = {
  item: ProjectItem;
};

export const ProjectCard = ({ item }: ProjectCardProps) => {
  const { lang } = useLang();
  const isInProgress = item.completedYear === null;
  const hasYear = item.completedYear !== null;
  const hasClient = Boolean(item.client);

  return (
    <Link to={`${PagePaths.Projects}/${item.slug}`} className={classes.card}>
      <div className={classes.image_wrapper}>
        <div className={classes.badges}>
          {item.categoryLabel && (
            <span className={classes.badge}>{item.categoryLabel}</span>
          )}
          {isInProgress && (
            <span className={classes.status_badge}>
              {getLocalized(PROJECT_IN_PROGRESS_LABEL, lang)}
            </span>
          )}
        </div>
        <img src={item.imageUrl} alt={item.title} loading="lazy" />
      </div>

      <div className={classes.content}>
        {(hasYear || hasClient) && (
          <div className={classes.meta}>
            {hasYear && <span>{item.completedYear}</span>}
            {hasYear && hasClient && <span className={classes.dot}>·</span>}
            {hasClient && <span>{item.client}</span>}
          </div>
        )}

        <h3>{item.title}</h3>

        <div className={classes.footer}>
          <span className={classes.location}>{item.location}</span>
          <span className={classes.more_btn}>
            {t('more', lang)} <span className={classes.arrow}>↗</span>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;