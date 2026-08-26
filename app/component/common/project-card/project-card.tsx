import { Link } from 'react-router';
import { PagePaths } from '~/constants/navigation';
import type { ProjectItem } from '~/types/project';
import classes from './project-card.module.css';
import { useLang } from '~/context/language-context';
import { getLocalized, t } from '~/constants/translations';

type ProjectCardProps = {
  item: ProjectItem;
};

export const ProjectCard = ({ item }: ProjectCardProps) => {
  const { lang } = useLang();
  return (
    <Link to={`${PagePaths.Projects}/${item.slug}`} className={classes.card}>
      <div className={classes.image_wrapper}>
        <div className={classes.badges}>
          <span className={classes.badge}>{getLocalized(item.categoryLabel, lang)}</span>
          {item.status === 'in_progress' && (
            <span className={classes.status_badge}>
              {getLocalized(item.statusLabel, lang) || 'В работе'}
            </span>
          )}
        </div>
        <img src={item.imageUrl} alt={getLocalized(item.title, lang)} />
      </div>

      <div className={classes.content}>
        <div className={classes.meta}>
          <span>{item.year}</span>
          <span className={classes.dot}>·</span>
          <span>{getLocalized(item.client, lang)}</span>
        </div>

        <h3>{getLocalized(item.title, lang)}</h3>

        <div className={classes.footer}>
          <span className={classes.location}>{getLocalized(item.location, lang)}</span>
          <span className={classes.more_btn}>
            {t('more', lang)} <span className={classes.arrow}>↗</span>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
