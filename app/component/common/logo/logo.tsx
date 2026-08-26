import type { FC } from 'react';
import type { CommonProps } from '~/types/common';

import { Link } from 'react-router';

import { PagePaths } from '~/constants/navigation';
import classNames from 'classnames';
import classes from './logo.module.css';
import { t } from '~/constants/translations';
import { useLang } from '~/context/language-context';

const Logo: FC<CommonProps> = ({ className, style }) => {
  const { lang } = useLang();
  return (
    <Link to={PagePaths.Home} className={classNames(classes.logo, className)} style={style}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={classes.icon}>
        <path
          d="M8 26L20 33L32 26"
          stroke="#0284c7"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 20L20 27L32 20"
          stroke="#0284c7"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.7"
        />
        <path d="M20 7L32 14L20 21L8 14L20 7Z" fill="#c2410c" />
        <circle cx="20" cy="14" r="2.5" fill="#FFFFFF" />
      </svg>
      <div className={classes.textBlock}>
        <span className={classes.title}>
          {t('logo.title_prefix', lang)}
          <span className={classes.accent}>{t('logo.title_suffix', lang)}</span>
        </span>
        <span className={classes.subtitle}>{t('logo.subtitle', lang)}</span>
      </div>
    </Link>
  );
};

export default Logo;
