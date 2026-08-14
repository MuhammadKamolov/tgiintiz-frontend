import Container from '~/component/common/container/container';
import classes from './specialists-section.module.css';
import SectionHeader from '~/component/common/section-header/section-header';
import { SPECIALISTS_DATA } from '~/constants/about';

export const SpecialistsSection = () => {
  return (
    <section className={classes.section}>
      <Container>
        <SectionHeader titleAs="h2" subTitle="КОМАНДА" title="Специалисты и научный потенциал" />
        <div className={classes.grid}>
          {SPECIALISTS_DATA.map((item) => (
            <div className={classes.card} key={item.id}>
              <div className={classes.card_header}>
                <svg
                  className={classes.card_icon}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <span className={classes.count}>{item.count}</span>
              </div>
              <div className={classes.card_content}>
                <h3 className={classes.title}>{item.title}</h3>
                <span className={classes.category}>{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default SpecialistsSection;
