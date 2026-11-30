import { Link } from 'react-router';
import SubTitle from '~/component/common/sub-title/sub-title';
import { PagePaths } from '~/constants/navigation';
import { t } from '~/constants/translations';
import { useLang } from '~/context/language-context';
import type { ServiceItem } from '~/types/service';
import classes from './service-card.module.css';

type ServiceCardProps = {
  item: ServiceItem;
};

export const ServiceCard = ({ item }: ServiceCardProps) => {
  const { lang } = useLang();

  return (
    <Link to={`${PagePaths.Services}/${item.slug}`} className={classes.card}>
      <div className={classes.image_wrapper}>
        <span className={classes.number}>{item.number}</span>
        <img src={item.imageUrl} alt={item.title} loading="lazy" />
      </div>

      <div className={classes.content}>
        {item.categoryLabel && <SubTitle>{item.categoryLabel}</SubTitle>}
        <h3>{item.title}</h3>
        <p>{item.description}</p>

        <div className={classes.footer}>
          <span className={classes.more_btn}>
            {t('more', lang)} <span className={classes.arrow}>↗</span>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ServiceCard;