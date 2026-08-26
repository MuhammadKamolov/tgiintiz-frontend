import { Link } from 'react-router';
import SubTitle from '~/component/common/sub-title/sub-title';
import { PagePaths } from '~/constants/navigation';
import type { ServiceItem } from '~/types/service';
import classes from './service-card.module.css';
import { getLocalized, t } from '~/constants/translations';
import { useLang } from '~/context/language-context';

type ServiceCardProps = {
  item: ServiceItem;
};

export const ServiceCard = ({ item }: ServiceCardProps) => {
  const { lang } = useLang();

  return (
    <Link to={`${PagePaths.Services}/${item.category}`} className={classes.card}>
      <div className={classes.image_wrapper}>
        <span className={classes.number}>{item.number}</span>
        <img src={item.imageUrl} alt={getLocalized(item.title, lang)} />
      </div>

      <div className={classes.content}>
        <SubTitle>{getLocalized(item.categoryLabel, lang)}</SubTitle>
        <h3>{getLocalized(item.title, lang)}</h3>
        <p>{getLocalized(item.description, lang)}</p>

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
