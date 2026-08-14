import type { FC, PropsWithChildren } from 'react';
import type { CommonProps } from '~/types/common';

import classNames from 'classnames';
import classes from './container.module.css';

const Container: FC<CommonProps<PropsWithChildren>> = ({ className, style, children }) => {
  return (
    <div className={classNames(classes.container, className)} style={style}>
      {children}
    </div>
  );
};

export default Container;
