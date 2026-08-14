import type { FC } from 'react';
import type { CommonProps } from '~/types/common';

import { Link } from 'react-router';

import { PagePaths } from '~/constants/navigation';
import classNames from 'classnames';
import classes from './logo.module.css';

const Logo: FC<CommonProps> = ({ className, style }) => {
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
          stroke="#0284C7"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 20L20 27L32 20"
          stroke="#0284C7"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.7"
        />
        <path d="M20 7L32 14L20 21L8 14L20 7Z" fill="#EA580C" />
        <circle cx="20" cy="14" r="2.5" fill="#FFFFFF" />
      </svg>
      <div className={classes.textBlock}>
        <span className={classes.title}>
          ТАДЖИК<span className={classes.accent}>ГИИНТИЗ</span>
        </span>
        <span className={classes.subtitle}>Инженерные изыскания</span>
      </div>
    </Link>
  );
};

export default Logo;
