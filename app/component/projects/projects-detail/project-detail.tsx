import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';

import Container from '~/component/common/container/container';
import ImageSlider from '~/component/common/image-slider/image-slider';
import WorkScope from '~/component/projects/work-scope/work-scope';
import { PagePaths } from '~/constants/navigation';
import { PROJECT_IN_PROGRESS_LABEL } from '~/constants/projects';
import { getLocalized, t, type LocalizedText } from '~/constants/translations';
import { useLang } from '~/context/language-context';
import { ApiError } from '~/lib/api-client';
import { getProjectBySlug } from '~/services/projects.service';
import type { ProjectItem } from '~/types/project';

import classes from './project-detail.module.css';

const DETAIL_MESSAGES: Record<'loading' | 'error' | 'retry', LocalizedText> = {
  loading: {
    ru: 'Загрузка проекта...',
    tj: 'Боргирии лоиҳа...',
    en: 'Loading project...',
  },
  error: {
    ru: 'Не удалось загрузить данные проекта.',
    tj: 'Боргирии маълумоти лоиҳа муяссар нашуд.',
    en: 'Failed to load project details.',
  },
  retry: {
    ru: 'Повторить',
    tj: 'Такрор кардан',
    en: 'Retry',
  },
};

export const ProjectDetail = () => {
  const { slug } = useParams();
  const { lang } = useLang();

  const [project, setProject] = useState<ProjectItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!slug) {
      setProject(null);
      setIsNotFound(true);
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    setIsLoading(true);
    setIsNotFound(false);
    setError(null);

    getProjectBySlug(slug, lang, { signal: controller.signal })
      .then((item) => {
        setProject(item);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setProject(null);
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
          <output>{getLocalized(DETAIL_MESSAGES.loading, lang)}</output>
        </Container>
      </section>
    );
  }

  if (error) {
    return (
      <section className={classes.section}>
        <Container>
          <div className={classes.not_found} role="alert">
            <h2>{getLocalized(DETAIL_MESSAGES.error, lang)}</h2>
            <p>{error}</p>
            <button
              type="button"
              className={classes.back_btn}
              onClick={() => setReloadKey((prev) => prev + 1)}>
              {getLocalized(DETAIL_MESSAGES.retry, lang)}
            </button>
          </div>
        </Container>
      </section>
    );
  }

  if (isNotFound || !project) {
    return (
      <section className={classes.section}>
        <Container>
          <div className={classes.not_found}>
            <h2>{t('project.not_found_title', lang)}</h2>
            <p>{t('project.not_found_desc', lang)}</p>
            <Link to={PagePaths.Projects} className={classes.back_btn}>
              ← {t('project.back_to_catalog', lang)}
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  const isInProgress = project.completedYear === null;

  return (
    <section className={classes.section}>
      <Container className={classes.detail_container}>
        <div className={classes.nav_path}>
          <Link to={PagePaths.Projects}>← {t('project.back_to_portfolio', lang)}</Link>
          {project.categoryLabel && (
            <>
              <span className={classes.slash}>/</span>
              <span className={classes.current_page}>{project.categoryLabel.toUpperCase()}</span>
            </>
          )}
        </div>

        <div className={classes.detail_layout}>
          <div className={classes.text_block}>
            <div className={classes.badges_row}>
              {project.categoryLabel && (
                <span className={classes.badge}>{project.categoryLabel}</span>
              )}
              {project.completedYear !== null && (
                <span className={classes.year_badge}>{project.completedYear}</span>
              )}
              {isInProgress && (
                <span className={classes.status_badge}>
                  {getLocalized(PROJECT_IN_PROGRESS_LABEL, lang)}
                </span>
              )}
            </div>

            <h1>{project.title}</h1>
            {project.fullDescription && (
              <p className={classes.description}>{project.fullDescription}</p>
            )}

            <div className={classes.info_meta}>
              {project.client && (
                <div className={classes.info_item}>
                  <span className={classes.info_label}>{t('project.client', lang)}</span>
                  <span className={classes.info_value}>{project.client}</span>
                </div>
              )}
              {project.location && (
                <div className={classes.info_item}>
                  <span className={classes.info_label}>{t('project.location', lang)}</span>
                  <span className={classes.info_value}>{project.location}</span>
                </div>
              )}
            </div>
          </div>

          <ImageSlider images={project.images} title={project.title} />
        </div>

        {project.services.length > 0 && (
          <div className={classes.technical_grid}>
            <WorkScope items={project.services} />
          </div>
        )}
      </Container>
    </section>
  );
};

export default ProjectDetail;
