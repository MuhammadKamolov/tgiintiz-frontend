import { Link } from 'react-router';
import Container from '~/component/common/container/container';
import SubTitle from '~/component/common/sub-title/sub-title';
import Stats from './stats/stats';
import { PagePaths } from '~/constants/navigation';
import classes from './hero-section.module.css';
import { useLang } from '~/context/language-context';
import { t } from '~/constants/translations';

const HeroSection = () => {
  const { lang } = useLang();

  return (
    <section className={classes.section}>
      <Container>
        <div className={classes.hero_content}>
          <div className={classes.text_block}>
            <SubTitle>{t('hero.subtitle', lang)}</SubTitle>
            <h1>{t('hero.title', lang)}</h1>
            <p>{t('hero.description', lang)}</p>
          </div>

          <div className={classes.button_wrapper}>
            <Link to={PagePaths.Contacts}>
              <div className={classes.icon}></div>
              {t('hero.cta_order', lang)}
            </Link>
            <Link to={PagePaths.Services}>{t('hero.cta_services', lang)}</Link>
          </div>
        </div>

        <Stats />
      </Container>
    </section>
  );
};

export default HeroSection;
