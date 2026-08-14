import classes from './stats.module.css';

const heroStats = [
  { value: '50+', tag: 'с 1972 года', label: 'лет опыта изысканий' },
  { value: '1000+', tag: 'по всей стране', label: 'обследованных объектов' },
  { value: '100%', tag: 'без замечаний', label: 'экспертиз пройдено' },
];

const Stats = () => {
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
