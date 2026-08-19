import Container from '~/component/common/container/container';
import classes from './about-catalog.module.css';
import SectionHeader from '~/component/common/section-header/section-header';
import CtaSection from '~/component/common/cta-section/cta-section';
import { PagePaths } from '~/constants/navigation';
import HistoryTimeline from '../history-timeline/history-timeline';
import EquipmentPark from '../equipment-park/equipment-park';
import SpecialistsSection from '../specialists-section/specialists-section';
import DocumentsSection from '../documents-section/documents-section';

const AboutCatalog = () => {
  return (
    <>
      <section className={classes.section}>
        <Container>
          <SectionHeader
            className={classes.hero_header}
            titleAs="h1"
            subTitle="ОБ ИНСТИТУТЕ · С 1972 ГОДА"
            title="Главный научно-изыскательский центр Таджикистана"
            description="Более 50 лет обеспечиваем нормативную точность геологических, геодезических и гидрогеологических изысканий для стратегических сооружений республики."></SectionHeader>
        </Container>
      </section>
      <HistoryTimeline />
      <EquipmentPark />
      <SpecialistsSection />
      <DocumentsSection />

      <CtaSection
        className={classes.section_blue}
        title="Готовы начать проект с проверенным подрядчиком?"
        ctaCopy="Связаться с институтом"
        ctaUrl={PagePaths.Contacts}
      />
    </>
  );
};

export default AboutCatalog;
