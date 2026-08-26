import Container from '~/component/common/container/container';
import classes from './about-catalog.module.css';
import SectionHeader from '~/component/common/section-header/section-header';
import CtaSection from '~/component/common/cta-section/cta-section';
import { PagePaths } from '~/constants/navigation';
import HistoryTimeline from '../history-timeline/history-timeline';
import EquipmentPark from '../equipment-park/equipment-park';
import SpecialistsSection from '../specialists-section/specialists-section';
import DocumentsSection from '../documents-section/documents-section';
import { useLang } from '~/context/language-context';
import { t } from '~/constants/translations';

const AboutCatalog = () => {
  const { lang } = useLang();
  return (
    <>
      <section className={classes.section}>
        <Container>
          <SectionHeader
            className={classes.hero_header}
            titleAs="h1"
            subTitle={t('about_catalog.subtitle', lang)}
            title={t('about_catalog.title', lang)}
            description={t('about_catalog.description', lang)}
          />
        </Container>
      </section>
      <HistoryTimeline />
      <EquipmentPark />
      <SpecialistsSection />
      <DocumentsSection />

      <CtaSection
        className={classes.section_blue}
        title={t('about_catalog.cta_title', lang)}
        ctaCopy={t('about_catalog.cta_copy', lang)}
        ctaUrl={PagePaths.Contacts}
      />
    </>
  );
};

export default AboutCatalog;
