import type { ReactNode } from 'react';
import classNames from 'classnames';

import classes from './sub-title.module.css';

type SubTitleProps = {
  children: ReactNode;
  className?: string;
};

const SubTitle = ({ children, className }: SubTitleProps) => {
  return <small className={classNames(classes.subtitle, className)}>{children}</small>;
};

export default SubTitle;
