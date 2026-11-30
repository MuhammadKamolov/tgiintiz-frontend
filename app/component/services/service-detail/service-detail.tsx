import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';

import Container from '~/component/common/container/container';
import SubTitle from '~/component/common/sub-title/sub-title';
import { PagePaths } from '~/constants/navigation';
import { getLocalized, t, type LocalizedText } from '~/constants/translations';
import { useLang } from '~/context/language-context';
import { ApiError } from '~/lib/api-client';
import { getServiceBySlug } from '~/services/catalog.service';
import type { ServiceItem } from '~/types/service';

import classes from './service-detail.module.css';

const SERVICE_DETAIL_MESSAGES: Record<'loading' | 'error' | 'retry', LocalizedText> = {
  loading: {
    ru: 'Загрузка услуги...',
    tj: 'Боргирии хизматрасонӣ...',
    en: 'Loading service...',
  },
  error: {
    ru: 'Не удалось загрузить данные услуги.',
    tj: 'Боргирии маълумоти хизматрасонӣ муяссар нашуд.',
    en: 'Failed to load service details.',
  },
  retry: {
    ru: 'Повторить',
    tj: 'Такрор кардан',
    en: 'Retry',
  },
};

const ServiceDetail = () => {
  const { slug } = useParams();
  const { lang } = useLang();

  const [service, setService] = useState<ServiceItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!slug) {
      setService(null);
      setIsNotFound(true);
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    setIsLoading(true);
    setIsNotFound(false);
    setError(null);

    getServiceBySlug(slug, lang, { signal: controller.signal })
      .then((item) => {
        setService(item);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setService(null);
        if (err instanceof ApiError && err.status === 404) {
          setIsNotFound(true);
        } else {
          setError(err instanceof Error ? err.message : 'Unknown error');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [slug, lang, reloadKey]);

  if (isLoading) {
    return (
      <section className={classes.section}>
        <Container>
          <output>{getLocalized(SERVICE_DETAIL_MESSAGES.loading, lang)}</output>
        </Container>
      </section>
    );
  }

  if (error) {
    return (
      <section className={classes.section}>
        <Container>
          <div className={classes.not_found} role="alert">
            <h2>{getLocalized(SERVICE_DETAIL_MESSAGES.error, lang)}</h2>
            <p>{error}</p>
            <button
              type="button"
              className={classes.back_btn}
              onClick={() => setReloadKey((prev) => prev + 1)}
            >
              {getLocalized(SERVICE_DETAIL_MESSAGES.retry, lang)}
            </button>
          </div>
        </Container>
      </section>
    );
  }

  if (isNotFound || !service) {
    return (
      <section className={classes.section}>
        <Container>
          <div className={classes.not_found}>
            <h2>{t('service.not_found_title', lang)}</h2>
            <p>{t('service.not_found_desc', lang)}</p>
            <Link to={PagePaths.Services} className={classes.back_btn}>
              ← {t('service.back_to_catalog', lang)}
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  const hasNormative = Boolean(service.normativeBase && service.normativeBase.length > 0);
  const hasEquipment = Boolean(service.equipment && service.equipment.length > 0);

  return (
    <section className={classes.section}>
      <Container>
        <div className={classes.nav_path}>
          <Link to={PagePaths.Services}>← {t('nav.services', lang)}</Link>
          {service.categoryLabel && (
            <>
              <span className={classes.slash}>/</span>
              <span className={classes.current_page}>
                {service.categoryLabel.toUpperCase()}
              </span>
            </>
          )}
        </div>

        <div className={classes.detail_layout}>
          <div className={classes.text_block}>
            {service.categoryLabel && <SubTitle>{service.categoryLabel}</SubTitle>}
            <h1>{service.title}</h1>
            {service.fullDescription && <p>{service.fullDescription}</p>}
          </div>

          <div className={classes.preview_box}>
            {service.categoryLabel && (
              <span className={classes.badge}>
                {service.categoryLabel.toUpperCase()}
              </span>
            )}
            <img src={service.imageUrl} alt={service.title} />
          </div>
        </div>

        {(hasNormative || hasEquipment) && (
          <div className={classes.extra_sections}>
            <div className={classes.two_col_grid}>
              {hasNormative && (
                <div className={classes.normative_block}>
                  <SubTitle>{t('service.normative_base', lang)}</SubTitle>
                  <div className={classes.normative_list}>
                    {service.normativeBase!.map((doc) => (
                      <div key={doc.code} className={classes.normative_item}>
                        <span className={classes.doc_icon}></span>
                        <div>
                          <h4>{doc.code}</h4>
                          <p>{doc.title}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {hasEquipment && (
                <div className={classes.equipment_block}>
                  <SubTitle>{t('service.equipment', lang)}</SubTitle>
                  <div className={classes.equipment_grid}>
                    {service.equipment!.map((item, index) => (
                      <div key={`${item.name}-${index}`} className={classes.equip_card}>
                        <h4>{item.name}</h4>
                        <span>{item.spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
};

export default ServiceDetail;