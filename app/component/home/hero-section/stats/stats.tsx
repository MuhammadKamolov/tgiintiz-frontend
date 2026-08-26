import classes from './stats.module.css';
import { useLang } from '~/context/language-context';
import { t } from '~/constants/translations';

const Stats = () => {
  const { lang } = useLang();

  const heroStats = [
    { value: '50+', tag: t('stats.exp_tag', lang), label: t('stats.exp_label', lang) },
    { value: '1000+', tag: t('stats.objects_tag', lang), label: t('stats.objects_label', lang) },
    { value: '100%', tag: t('stats.expertise_tag', lang), label: t('stats.expertise_label', lang) },
  ];
  return (
    <div className={classes.stats_wrapper}>
      {heroStats.map((stat) => (
        <div key={stat.value}>
          <div className={classes.stat_header}>
            <span>{stat.value}</span>
            <small>{stat.tag}</small>
          </div>
          <p>{stat.label}</p>
        </div>
      ))}
    </div>
  );
};

export default Stats;
