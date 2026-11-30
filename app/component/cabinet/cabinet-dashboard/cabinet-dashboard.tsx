import {
  useCallback,
  useEffect,
  useState,
  type ChangeEvent,
  type SubmitEvent,
} from 'react';
import Container from '~/component/common/container/container';
import SectionHeader from '~/component/common/section-header/section-header';
import { getLocalized, t, type LocalizedText } from '~/constants/translations';
import { useAuth } from '~/context/auth-context';
import { useLang } from '~/context/language-context';
import { getServices } from '~/services/catalog.service';
import {
  getMySurveys,
  MAX_ATTACHMENT_SIZE_BYTES,
  submitFullSurveyRequest,
} from '~/services/surveys.service';
import type { ServiceItem } from '~/types/service';
import type { SurveyRequestItem, SurveyStatus } from '~/types/survey';

import classes from './cabinet-dashboard.module.css';

const CABINET_MESSAGES: Record<
  'loadingSession' | 'loadingSurveys' | 'submitSuccess' | 'fileTooLarge' | 'removeFile',
  LocalizedText
> = {
  loadingSession: {
    ru: 'Проверка сессии...',
    tj: 'Санҷиши сессия...',
    en: 'Checking session...',
  },
  loadingSurveys: {
    ru: 'Загрузка ваших заявок...',
    tj: 'Боргирии дархостҳои шумо...',
    en: 'Loading your requests...',
  },
  submitSuccess: {
    ru: 'Заявка успешно отправлена в институт.',
    tj: 'Дархост ба институт бо муваффақият фиристода шуд.',
    en: 'Request successfully submitted to the institute.',
  },
  fileTooLarge: {
    ru: 'Файл превышает максимальный размер 10 МБ.',
    tj: 'Андозаи файл аз 10 МБ зиёд аст.',
    en: 'File exceeds the 10 MB maximum size.',
  },
  removeFile: {
    ru: 'Удалить',
    tj: 'Нест кардан',
    en: 'Remove',
  },
};

const STATUS_KEY_MAP: Record<SurveyStatus, string> = {
  pending: 'cabinet.status_pending',
  in_progress: 'cabinet.status_in_progress',
  approved: 'cabinet.status_approved',
  rejected: 'cabinet.status_rejected',
};

const STATUS_CLASS_MAP: Record<SurveyStatus, string> = {
  pending: classes.status_pending,
  in_progress: classes.status_in_progress,
  approved: classes.status_approved,
  rejected: classes.status_rejected,
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const CabinetDashboard = () => {
  const { lang } = useLang();
  const {
    user,
    isAuthenticated,
    isLoading: isAuthLoading,
    login,
    registerAndLogin,
    logout,
  } = useAuth();

  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isAuthSubmitting, setIsAuthSubmitting] = useState(false);

  const [availableServices, setAvailableServices] = useState<ServiceItem[]>([]);
  const [surveys, setSurveys] = useState<SurveyRequestItem[]>([]);
  const [isSurveysLoading, setIsSurveysLoading] = useState(false);
  const [surveysError, setSurveysError] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [selectedServiceIds, setSelectedServiceIds] = useState<number[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated) return;
    const controller = new AbortController();

    getServices({ lang, signal: controller.signal })
      .then((items) => setAvailableServices(items))
      .catch(() => {
        if (!controller.signal.aborted) {
          setAvailableServices([]);
        }
      });

    return () => controller.abort();
  }, [isAuthenticated, lang]);

  const loadSurveys = useCallback(async (signal?: AbortSignal) => {
    setIsSurveysLoading(true);
    setSurveysError(null);
    try {
      const items = await getMySurveys({ page: 1, pageSize: 50, signal });
      setSurveys(items);
    } catch (err: unknown) {
      if (signal?.aborted) return;
      setSurveysError(err instanceof Error ? err.message : 'Failed to load surveys');
    } finally {
      if (!signal?.aborted) {
        setIsSurveysLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      setSurveys([]);
      return;
    }

    const controller = new AbortController();
    void loadSurveys(controller.signal);
    return () => controller.abort();
  }, [isAuthenticated, loadSurveys]);

  async function handleAuthSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setAuthError(null);
    setIsAuthSubmitting(true);

    try {
      if (authMode === 'login') {
        await login({ email, password });
      } else {
        await registerAndLogin({ email, password });
      }
      setPassword('');
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setIsAuthSubmitting(false);
    }
  }

  function toggleService(serviceId: number) {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]
    );
  }

  function handleFilesChange(e: ChangeEvent<HTMLInputElement>) {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const incoming = Array.from(fileList);
    const oversized = incoming.find((f) => f.size > MAX_ATTACHMENT_SIZE_BYTES);
    if (oversized) {
      setSubmitError(`${getLocalized(CABINET_MESSAGES.fileTooLarge, lang)} (${oversized.name})`);
      e.target.value = '';
      return;
    }

    setSubmitError(null);
    setSelectedFiles((prev) => [...prev, ...incoming]);
    e.target.value = '';
  }

  function removeFile(indexToRemove: number) {
    setSelectedFiles((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  }

  async function handleSurveySubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);
    setIsSubmitting(true);

    try {
      const result = await submitFullSurveyRequest({
        title,
        location,
        description,
        serviceIds: selectedServiceIds,
        files: selectedFiles,
      });

      setSurveys((prev) => [result.survey, ...prev]);
      setTitle('');
      setLocation('');
      setDescription('');
      setSelectedServiceIds([]);
      setSelectedFiles([]);

      if (result.failedFiles.length > 0) {
        const failedNames = result.failedFiles.map((f) => f.fileName).join(', ');
        setSubmitSuccess(
          `${getLocalized(CABINET_MESSAGES.submitSuccess, lang)} (Не загружены файлы: ${failedNames})`
        );
      } else {
        setSubmitSuccess(getLocalized(CABINET_MESSAGES.submitSuccess, lang));
      }
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to submit request');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isAuthLoading) {
    return (
      <section className={classes.section}>
        <Container>
          <output>{getLocalized(CABINET_MESSAGES.loadingSession, lang)}</output>
        </Container>
      </section>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <section className={classes.section}>
        <Container>
          <SectionHeader
            titleAs="h1"
            subTitle={t('cabinet.subtitle', lang)}
            title={t('cabinet.auth_title', lang)}
            description={t('cabinet.auth_desc', lang)}
          />

          <div className={classes.auth_card}>
            <div className={classes.auth_tabs}>
              <button
                type="button"
                className={authMode === 'login' ? classes.tab_active : classes.tab_btn}
                onClick={() => {
                  setAuthMode('login');
                  setAuthError(null);
                }}
              >
                {t('cabinet.tab_login', lang)}
              </button>
              <button
                type="button"
                className={authMode === 'register' ? classes.tab_active : classes.tab_btn}
                onClick={() => {
                  setAuthMode('register');
                  setAuthError(null);
                }}
              >
                {t('cabinet.tab_register', lang)}
              </button>
            </div>

            <form className={classes.form} onSubmit={handleAuthSubmit}>
              <label className={classes.field}>
                <span>{t('cabinet.email', lang)}</span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="client@company.tj"
                />
              </label>

              <label className={classes.field}>
                <span>{t('cabinet.password', lang)}</span>
                <input
                  type="password"
                  required
                  minLength={8}
                  maxLength={72}
                  autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </label>

              {authError && (
                <p className={classes.error_box} role="alert">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                className={classes.primary_btn}
                disabled={isAuthSubmitting}
              >
                {authMode === 'login'
                  ? t('cabinet.submit_login', lang)
                  : t('cabinet.submit_register', lang)}
              </button>
            </form>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className={classes.section}>
      <Container>
        <div className={classes.top_bar}>
          <SectionHeader
            titleAs="h1"
            subTitle={t('cabinet.subtitle', lang)}
            title={user.email}
          />
          <button
            type="button"
            className={classes.logout_btn}
            onClick={() => void logout()}
          >
            {t('cabinet.logout', lang)}
          </button>
        </div>

        <div className={classes.dashboard_grid}>
          <div className={classes.panel}>
            <h2 className={classes.panel_title}>{t('cabinet.new_request_title', lang)}</h2>

            <form className={classes.form} onSubmit={handleSurveySubmit}>
              <label className={classes.field}>
                <span>{t('cabinet.object_title', lang)}</span>
                <input
                  type="text"
                  required
                  minLength={3}
                  maxLength={255}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t('cabinet.object_placeholder', lang)}
                />
              </label>

              <label className={classes.field}>
                <span>{t('cabinet.location', lang)}</span>
                <input
                  type="text"
                  maxLength={255}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={t('cabinet.location_placeholder', lang)}
                />
              </label>

              <label className={classes.field}>
                <span>{t('cabinet.description', lang)}</span>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t('cabinet.description_placeholder', lang)}
                />
              </label>

              {availableServices.length > 0 && (
                <div className={classes.field}>
                  <span>{t('cabinet.services_label', lang)}</span>
                  <div className={classes.services_list}>
                    {availableServices.map((service) => {
                      const checked = selectedServiceIds.includes(service.id);
                      return (
                        <label
                          key={service.id}
                          className={checked ? classes.service_chip_active : classes.service_chip}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleService(service.id)}
                          />
                          <span>{service.title}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className={classes.field}>
                <span>{t('cabinet.files_label', lang)}</span>
                <input
                  type="file"
                  multiple
                  onChange={handleFilesChange}
                  className={classes.file_input}
                />

                {selectedFiles.length > 0 && (
                  <ul className={classes.file_list}>
                    {selectedFiles.map((file, index) => (
                      <li key={`${file.name}-${index}`} className={classes.file_item}>
                        <span>
                          {file.name} ({formatFileSize(file.size)})
                        </span>
                        <button
                          type="button"
                          className={classes.remove_file_btn}
                          onClick={() => removeFile(index)}
                        >
                          {getLocalized(CABINET_MESSAGES.removeFile, lang)}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {submitError && (
                <p className={classes.error_box} role="alert">
                  {submitError}
                </p>
              )}

              {submitSuccess && (
                <output className={classes.success_box}>{submitSuccess}</output>
              )}

              <button
                type="submit"
                className={classes.primary_btn}
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? t('cabinet.submitting', lang)
                  : t('cabinet.submit_request', lang)}
              </button>
            </form>
          </div>

          <div className={classes.panel}>
            <h2 className={classes.panel_title}>{t('cabinet.my_requests_title', lang)}</h2>

            {isSurveysLoading && (
              <output>{getLocalized(CABINET_MESSAGES.loadingSurveys, lang)}</output>
            )}

            {!isSurveysLoading && surveysError && (
              <p className={classes.error_box} role="alert">
                {surveysError}
              </p>
            )}

            {!isSurveysLoading && !surveysError && surveys.length === 0 && (
              <p className={classes.empty_text}>{t('cabinet.no_requests', lang)}</p>
            )}

            {!isSurveysLoading && !surveysError && surveys.length > 0 && (
              <div className={classes.requests_list}>
                {surveys.map((item) => (
                  <article key={item.id} className={classes.request_card}>
                    <div className={classes.request_header}>
                      <span className={classes.request_id}>#{item.id}</span>
                      <span
                        className={`${classes.status_badge} ${STATUS_CLASS_MAP[item.status]}`}
                      >
                        {t(STATUS_KEY_MAP[item.status], lang)}
                      </span>
                    </div>

                    <h3 className={classes.request_title}>{item.title}</h3>

                    {item.location && (
                      <p className={classes.request_meta}>{item.location}</p>
                    )}

                    {item.description && (
                      <p className={classes.request_desc}>{item.description}</p>
                    )}

                    <time className={classes.request_date} dateTime={item.createdAt}>
                      {new Date(item.createdAt).toLocaleDateString(
                        lang === 'en' ? 'en-US' : 'ru-RU'
                      )}
                    </time>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CabinetDashboard;