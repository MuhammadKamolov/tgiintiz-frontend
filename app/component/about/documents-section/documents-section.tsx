import Container from '~/component/common/container/container';
import classes from './documents-section.module.css';
import SectionHeader from '~/component/common/section-header/section-header';
import SliderControls from '~/component/common/slider-controls/slider-controls';
import { DOCUMENTS_DATA } from '~/constants/about';
import { useEffect, useRef, useState } from 'react';
import type { DocumentItem } from '~/types/about';
import { useLang } from '~/context/language-context';
import { t, getLocalized } from '~/constants/translations';

export const DocumentsSection = () => {
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);
  const { lang } = useLang();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPrevDisabled, setIsPrevDisabled] = useState(true);
  const [isNextDisabled, setIsNextDisabled] = useState(false);

  function handleScroll() {
    if (!containerRef.current) return;

    const { scrollLeft, clientWidth, scrollWidth } = containerRef.current;
    setIsPrevDisabled(scrollLeft <= 5);
    setIsNextDisabled(scrollLeft + clientWidth >= scrollWidth - 5);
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
      containerRef.current.scrollBy({ left: -containerRef.current.clientWidth, behavior: 'smooth' });
    }
  }

  return (
    <section className={classes.section}>
      <Container>
        <div className={classes.header_wrapper}>
          <SectionHeader
            titleAs="h2"
            subTitle={t('about_docs.subtitle', lang)}
            title={t('about_docs.title', lang)}
            description={t('about_docs.description', lang)}
          />
          <SliderControls
            onPrev={handlePrev}
            onNext={handleNext}
            isPrevDisabled={isPrevDisabled}
            isNextDisabled={isNextDisabled}
          />
        </div>

        <div className={classes.slider_wrapper}>
          <div className={classes.slider_container} ref={containerRef} onScroll={handleScroll}>
            <ul className={classes.slider_track}>
              {DOCUMENTS_DATA.map((item) => (
                <li key={item.id} className={classes.slider_item}>
                  <button
                    type="button"
                    className={classes.card}
                    onClick={() => setSelectedDoc(item)}
                  >
                    <div className={classes.image_wrapper}>
                      <span className={classes.badge}>{getLocalized(item.badge, lang)}</span>
                      <img
                        src={item.imageUrl}
                        alt={getLocalized(item.title, lang)}
                        className={classes.doc_img}
                      />
                    </div>

                    <div className={classes.card_body}>
                      <span className={classes.code}>{getLocalized(item.code, lang)}</span>
                      <h3 className={classes.title}>{getLocalized(item.title, lang)}</h3>

                      <div className={classes.footer}>
                        <div className={classes.meta}>
                          <span className={classes.issuer}>{getLocalized(item.issuer, lang)}</span>
                          <span className={classes.valid}>
                            {getLocalized(item.validUntil, lang)}
                          </span>
                        </div>
                        <span className={classes.arrow}>↗</span>
                      </div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {selectedDoc && (
          <div className={classes.modal_backdrop} onClick={() => setSelectedDoc(null)}>
            <button
              type="button"
              className={classes.close_btn}
              onClick={() => setSelectedDoc(null)}
            >
              ✕
            </button>
            <div className={classes.modal_box} onClick={(e) => e.stopPropagation()}>
              <img
                src={selectedDoc.imageUrl}
                alt={getLocalized(selectedDoc.title, lang)}
                className={classes.modal_img}
              />
              <div className={classes.modal_info}>
                <span className={classes.modal_badge}>{getLocalized(selectedDoc.badge, lang)}</span>
                <h3 className={classes.modal_title}>{getLocalized(selectedDoc.title, lang)}</h3>

                <div className={classes.modal_meta_grid}>
                  {[
                    { label: t('about_docs.modal_issuer', lang), value: selectedDoc.issuer },
                    { label: t('about_docs.modal_code', lang), value: selectedDoc.code },
                    { label: t('about_docs.modal_valid', lang), value: selectedDoc.validUntil },
                  ].map((metaItem) => (
                    <div key={metaItem.label} className={classes.modal_meta_item}>
                      <span className={classes.modal_label}>{getLocalized(metaItem.label, lang)}</span>
                      <span className={classes.modal_value}>{getLocalized(metaItem.value, lang)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
};

export default DocumentsSection;