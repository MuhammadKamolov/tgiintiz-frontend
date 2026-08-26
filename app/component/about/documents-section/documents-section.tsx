import Container from '~/component/common/container/container';
import classes from './documents-section.module.css';
import SectionHeader from '~/component/common/section-header/section-header';
import { DOCUMENTS_DATA } from '~/constants/about';
import { useState } from 'react';
import type { DocumentItem } from '~/types/about';
import { useLang } from '~/context/language-context';
import { t, getLocalized } from '~/constants/translations';

export const DocumentsSection = () => {
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);
  const { lang } = useLang();

  return (
    <section className={classes.section}>
      <Container>
        <SectionHeader
          titleAs="h2"
          subTitle={t('about_docs.subtitle', lang)}
          title={t('about_docs.title', lang)}
          description={t('about_docs.description', lang)}
        />
        <div className={classes.grid}>
          {DOCUMENTS_DATA.map((item) => (
            <button
              type="button"
              key={item.id}
              className={classes.card}
              onClick={() => setSelectedDoc(item)}>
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
                    <span className={classes.valid}>{getLocalized(item.validUntil, lang)}</span>
                  </div>
                  <span className={classes.arrow}>↗</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {selectedDoc && (
          <div className={classes.modal_backdrop} onClick={() => setSelectedDoc(null)}>
            <button
              type="button"
              className={classes.close_btn}
              onClick={() => setSelectedDoc(null)}>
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
                  ].map((item) => (
                    <div key={item.label} className={classes.modal_meta_item}>
                      <span className={classes.modal_label}>{getLocalized(item.label, lang)}</span>
                      <span className={classes.modal_value}>{getLocalized(item.value, lang)}</span>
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
