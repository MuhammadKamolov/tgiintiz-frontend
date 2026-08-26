import Container from '~/component/common/container/container';
import classes from './equipment-park.module.css';
import SectionHeader from '~/component/common/section-header/section-header';
import { EQUIPMENT_DATA } from '~/constants/about';
import { useLang } from '~/context/language-context';
import { t, getLocalized } from '~/constants/translations';

export const EquipmentPark = () => {
  const { lang } = useLang();
  return (
    <section className={classes.section}>
      <Container>
        <div className={classes.layout}>
          <SectionHeader
            titleAs="h2"
            subTitle={t('about_equipment.subtitle', lang)}
            title={t('about_equipment.title', lang)}
            description={t('about_equipment.description', lang)}
          />
        </div>
        <div className={classes.grid}>
          {EQUIPMENT_DATA.map((item) => (
            <div className={classes.card} key={item.id}>
              <svg
                className={classes.card_icon}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round">
                <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" />
                <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>{' '}
              <span className={classes.count}>{getLocalized(item.count, lang)}</span>
              <p className={classes.label}>{getLocalized(item.label, lang)}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default EquipmentPark;
