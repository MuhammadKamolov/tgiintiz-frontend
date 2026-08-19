import { useSearchParams } from 'react-router';

import classes from './services-catalog.module.css';
import Container from '~/component/common/container/container';
import SectionHeader from '~/component/common/section-header/section-header';
import ServiceCard from '~/component/common/service-card/service-card';
import { SERVICE_CATEGORY_TAB, SERVICES_DATA } from '~/constants/services';

import CategoryTabs from '~/component/common/category-tabs/category-tabs';
import CtaSection from '~/component/common/cta-section/cta-section';
import { PagePaths } from '~/constants/navigation';
import { useEffect, useState } from 'react';
import SliderControls from '~/component/common/slider-controls/slider-controls';

const ServiceCatalog = () => {
  const [searchParams] = useSearchParams();
  const currentCategory = searchParams.get('category') || 'all';
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredServices =
    currentCategory === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((item) => item.category === currentCategory);

  const VISIBLE_COUNT = 4;
  const maxIndex = Math.max(0, filteredServices.length - VISIBLE_COUNT);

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

  useEffect(() => {
    setCurrentIndex(0);
  }, [currentCategory]);

  return (
    <section className={classes.section}>
      <Container>
        <SectionHeader
          titleAs="h2"
          subTitle="Услуги · 6 ключевых направлений изысканий"
          title="Комплексный цикл инженерных изысканий"
          description="От глубокого бурения до 600 м и сейсмического микрорайонирования до испытаний на прессах Tecnotest — полный спектр изысканий по государственным и международным стандартам."></SectionHeader>

        <CategoryTabs tabs={SERVICE_CATEGORY_TAB} />

        <div className={classes.slider_wrapper}>
          <div className={classes.slider_container}>
            <ul
              className={classes.slider_track}
              style={{ transform: `translateX(-${currentIndex * (100 / VISIBLE_COUNT)}%)` }}>
              {filteredServices.map((service) => (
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
      <CtaSection
        title="Не определились с объёмом изысканий?"
        description="Инженеры института подберут оптимальный комплекс работ под ваш объект и этап проектирования."
        ctaCopy="Получить ТЗ"
        ctaUrl={PagePaths.Contacts}
      />
    </section>
  );
};

export default ServiceCatalog;
