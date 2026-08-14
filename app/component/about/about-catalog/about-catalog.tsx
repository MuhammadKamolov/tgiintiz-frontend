import Container from '~/component/common/container/container';
import classes from './about-catalog.module.css';
import SectionHeader from '~/component/common/section-header/section-header';
import CtaSection from '~/component/common/cta-section/cta-section';
import { PagePaths } from '~/constants/navigation';
import HistoryTimeline from '../history-timeline/history-timeline';
import EquipmentPark from '../equipment-park/equipment-park';
import SpecialistsSection from '../specialists-section/specialists-section';

const AboutCatalog = () => {
  return (
    <>
      <section className={classes.section}>
        <Container>
          <SectionHeader
            className={classes.hero_header}
            titleAs="h1"
            subTitle="О институте · с 1972 года"
            title="Памятник точности и геологическому наследию Таджикистана"
            description="Более полувека институт обеспечивает инженерные изыскания для ключевых объектов инфраструктуры страны — от плотины Рогунской ГЭС до мостов через Вахш."></SectionHeader>
        </Container>
      </section>
      <HistoryTimeline />
      <EquipmentPark />
      <SpecialistsSection />

      <CtaSection
        title="Готовы начать проект с проверенным подрядчиком?"
        ctaCopy="Связаться с институтом"
        ctaUrl={PagePaths.Contacts}
      />
    </>
  );
};

export default AboutCatalog;
