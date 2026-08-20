import { Link } from 'react-router';
import { useEffect, useRef, useState } from 'react';

import Container from '~/component/common/container/container';
import ServiceCard from '~/component/common/service-card/service-card';
import SectionHeader from '~/component/common/section-header/section-header';
import SliderControls from '~/component/common/slider-controls/slider-controls';
import { PagePaths } from '~/constants/navigation';
import { SERVICES_DATA } from '~/constants/services';

import classes from './services-section.module.css';

const ServicesSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPrevDisabled, setIsPrevDisabled] = useState(true);
  const [isNextDisabled, setIsNextDisabled] = useState(false);

  function handleScroll() {
    if (!containerRef.current) {
      return;
    }

    const scrollLeft = containerRef.current.scrollLeft;
    const clientWidth = containerRef.current.clientWidth;
    const scrollWidth = containerRef.current.scrollWidth;

    if (scrollLeft <= 5) {
      setIsPrevDisabled(true);
    } else {
      setIsPrevDisabled(false);
    }
    if (scrollLeft + clientWidth >= scrollWidth - 5) {
      setIsNextDisabled(true);
    } else {
      setIsNextDisabled(false);
    }
  }

  useEffect(() => {
    handleScroll();
  }, []);

  function handleNext() {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: containerRef.current.clientWidth, behavior: 'smooth' });
    }
  }

  function handlePrev() {
    if (containerRef.current) {
      containerRef.current.scrollBy({
        left: -containerRef.current.clientWidth,
        behavior: 'smooth',
      });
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
          <div className={classes.slider_container} ref={containerRef} onScroll={handleScroll}>
            <ul className={classes.slider_track}>
              {SERVICES_DATA.map((service) => (
                <li key={service.id} className={classes.slider_item}>
                  <ServiceCard item={service} />
                </li>
              ))}
            </ul>
          </div>
          <SliderControls
            onPrev={handlePrev}
            onNext={handleNext}
            isPrevDisabled={isPrevDisabled}
            isNextDisabled={isNextDisabled}
            className={classes.nav_controls}
          />
        </div>
      </Container>
    </section>
  );
};

export default ServicesSection;
