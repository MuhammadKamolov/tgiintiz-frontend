import classes from './history-timeline.module.css';
import { TIMELINE_DATA } from '~/constants/about';
import Container from '~/component/common/container/container';
import SectionHeader from '~/component/common/section-header/section-header';
import { useLang } from '~/context/language-context';
import { t, getLocalized } from '~/constants/translations';

export const HistoryTimeline = () => {
  const { lang } = useLang();

  return (
    <section className={classes.section}>
      <Container>
        <SectionHeader
          titleAs="h2"
          subTitle={t('about_history.subtitle', lang)}
          title={t('about_history.title', lang)}
        />
        <div className={classes.timeline_grid}>
          {TIMELINE_DATA.map((item, index) => (
            <div className={classes.timeline_item} key={index}>
              <span className={classes.year_tag}>
                <svg
                  className={classes.calendar_icon}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                  <line x1="16" x2="16" y1="2" y2="6" />
                  <line x1="8" x2="8" y1="2" y2="6" />
                  <line x1="3" x2="21" y1="10" y2="10" />
                </svg>
                <span>{item.year}</span>
              </span>
              <h3>{getLocalized(item.title, lang)}</h3>
              <p>{getLocalized(item.description, lang)}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default HistoryTimeline;
