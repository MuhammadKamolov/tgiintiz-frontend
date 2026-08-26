import { Link } from 'react-router';
import Container from '~/component/common/container/container';
import { PagePaths } from '~/constants/navigation';
import SectionHeader from '~/component/common/section-header/section-header';
import classes from './about-section.module.css';
import { useLang } from '~/context/language-context';
import { t } from '~/constants/translations';

export const AboutSection = () => {
  const { lang } = useLang();

  const certificatesData = [
    { id: 1, code: 'ISO/IEC 17025', title: t('cert.iso17025', lang) },
    { id: 2, code: 'ISO 9001:2015', title: t('cert.iso9001', lang) },
    { id: 3, code: '№ РЗ-7 0000442', title: t('cert.license', lang) },
    { id: 4, code: 'СМР-TJ-0842', title: t('cert.seismic', lang) },
  ];
  return (
    <section className={classes.section}>
      <Container>
        <div className={classes.card_wrapper}>
          <div className={classes.left_content}>
            <SectionHeader
              titleAs="h2"
              subTitle={t('home_about.subtitle', lang)}
              title={t('home_about.title', lang)}
              description={t('home_about.description', lang)}
            />
            <Link to={PagePaths.About} className={classes.about_link}>
              {t('home_about.link', lang)} <span className={classes.arrow}>↗</span>
            </Link>
          </div>

          <div className={classes.certificates_grid}>
            {certificatesData.map((item) => (
              <div key={item.id} className={classes.grid_item}>
                <span className={classes.code}>{item.code}</span>
                <p className={classes.title}>{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;
