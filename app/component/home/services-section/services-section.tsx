import { Link } from 'react-router';
import Container from '~/component/common/container/container';
import ServiceCard from '~/component/common/service-card/service-card';
import { PagePaths } from '~/constants/navigation';
import { SERVICES_DATA } from '~/constants/services';
import classes from './services-section.module.css';
import SectionHeader from '~/component/common/section-header/section-header';
import { useState } from 'react';
import SliderControls from '~/component/common/slider-controls/slider-controls';

const ServicesSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const VISIBLE_COUNT = 4;
  const maxIndex = Math.max(0, SERVICES_DATA.length - VISIBLE_COUNT);

  function handleNext(maxIndex: number) {
    if (currentIndex < maxIndex) {
      setCurrentIndex(currentIndex + 1);
    }
  }

  function handlePrev() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }

  return (
    <section className={classes.section}>
      <Container>
        <SectionHeader
          titleAs="h2"
          subTitle="НАПРАВЛЕНИЯ"
          title="Шесть специализированных дисциплин"
          description="Геология, геодезия, гидрогеология, сейсмология, экология и аккредитованная лаборатория — полный цикл изысканий по ГОСТ и ISO.">
          <Link to={PagePaths.Services} className={classes.all_services_link}>
            Все услуги <span className={classes.arrow}>↗</span>
          </Link>
        </SectionHeader>

        <div className={classes.slider_wrapper}>
          <div className={classes.slider_container}>
            <ul
              className={classes.slider_track}
              style={{ transform: `translateX(-${currentIndex * (100 / VISIBLE_COUNT)}%)` }}>
              {SERVICES_DATA.map((service) => (
                <li key={service.id} className={classes.slider_item}>
                  <ServiceCard item={service} />
                </li>
              ))}
            </ul>
          </div>
          <SliderControls
            onPrev={handlePrev}
            onNext={() => handleNext(maxIndex)}
            isPrevDisabled={currentIndex === 0}
            isNextDisabled={currentIndex >= maxIndex}
            className={classes.nav_controls}
          />
        </div>
      </Container>
    </section>
  );
};

export default ServicesSection;
