import { Link } from 'react-router';
import SubTitle from '~/component/common/sub-title/sub-title';
import { PagePaths } from '~/constants/navigation';
import type { ServiceItem } from '~/types/service';
import classes from './service-card.module.css';

type ServiceCardProps = {
  item: ServiceItem;
};

export const ServiceCard = ({ item }: ServiceCardProps) => {
  return (
    <Link to={`${PagePaths.Services}/${item.category}`} className={classes.card}>
      <div className={classes.image_wrapper}>
        <span className={classes.number}>{item.number}</span>
        <img src={item.imageUrl} alt={item.title} />
      </div>

      <div className={classes.content}>
        <SubTitle>{item.categoryLabel}</SubTitle>
        <h3>{item.title}</h3>
        <p>{item.description}</p>

        <div className={classes.footer}>
          <span className={classes.more_btn}>
            Подробнее <span className={classes.arrow}>↗</span>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ServiceCard;
