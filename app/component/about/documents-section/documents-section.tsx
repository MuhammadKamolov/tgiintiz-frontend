import Container from '~/component/common/container/container';
import classes from './documents-section.module.css';
import SectionHeader from '~/component/common/section-header/section-header';
import { DOCUMENTS_DATA } from '~/constants/about';
import { useState } from 'react';
import type { DocumentItem } from '~/types/about';

export const DocumentsSection = () => {
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);

  return (
    <section className={classes.section}>
      <Container>
        <SectionHeader
          titleAs="h2"
          subTitle="ДОКУМЕНТЫ"
          title="Лицензии и сертификаты"
          description={
            <>
              Действующие государственные лицензии и аккредитации.
              <br />
              Нажмите, чтобы увеличить.
            </>
          }
        />
        <div className={classes.grid}>
          {DOCUMENTS_DATA.map((item) => (
            <button
              type="button"
              key={item.id}
              className={classes.card}
              onClick={() => setSelectedDoc(item)}>
              
              {/* Превью документа */}
              <div className={classes.image_wrapper}>
                <span className={classes.badge}>{item.badge}</span>
                <img src={item.imageUrl} alt={item.title} className={classes.doc_img} />
              </div>

              {/* Текстовый контент карточки */}
              <div className={classes.card_body}>
                <span className={classes.code}>{item.code}</span>
                <h3 className={classes.title}>{item.title}</h3>

                <div className={classes.footer}>
                  <div className={classes.meta}>
                    <span className={classes.issuer}>{item.issuer}</span>
                    <span className={classes.valid}>{item.validUntil}</span>
                  </div>
                  <span className={classes.arrow}>↗</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Модальное окно */}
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
                alt={selectedDoc.title}
                className={classes.modal_img}
              />
              <div className={classes.modal_info}>
                <span className={classes.modal_badge}>{selectedDoc.badge}</span>
                <h3 className={classes.modal_title}>{selectedDoc.title}</h3>

                <div className={classes.modal_meta_grid}>
                  {[
                    { label: 'Орган:', value: selectedDoc.issuer },
                    { label: 'Номер:', value: selectedDoc.code },
                    { label: 'Действует до:', value: selectedDoc.validUntil },
                  ].map((item) => (
                    <div key={item.label} className={classes.modal_meta_item}>
                      <span className={classes.modal_label}>{item.label}</span>
                      <span className={classes.modal_value}>{item.value}</span>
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