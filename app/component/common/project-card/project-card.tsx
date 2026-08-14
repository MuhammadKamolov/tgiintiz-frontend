import { Link } from 'react-router';
import { PagePaths } from '~/constants/navigation';
import type { ProjectItem } from '~/types/project';
import classes from './project-card.module.css';

type ProjectCardProps = {
  item: ProjectItem;
};

export const ProjectCard = ({ item }: ProjectCardProps) => {
  return (
    <Link to={`${PagePaths.Projects}/${item.slug}`} className={classes.card}>
      <div className={classes.image_wrapper}>
        <div className={classes.badges}>
          <span className={classes.badge}>{item.categoryLabel}</span>
          {item.status === 'in_progress' && (
            <span className={classes.status_badge}>{item.statusLabel || 'В работе'}</span>
          )}
        </div>
        <img src={item.imageUrl} alt={item.title} />
      </div>

      <div className={classes.content}>
        <div className={classes.meta}>
          <span>{item.year}</span>
          <span className={classes.dot}>·</span>
          <span>{item.client}</span>
        </div>

        <h3>{item.title}</h3>

        <div className={classes.footer}>
          <span className={classes.location}>{item.location}</span>
          <span className={classes.more_btn}>
            Подробнее <span className={classes.arrow}>↗</span>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
