import type { ReactNode } from 'react';
import classes from './section-header.module.css';
import SubTitle from '../sub-title/sub-title';
import classNames from 'classnames';

type SectionHeaderProps = {
  subTitle: string;
  title: string;
  titleAs: 'h1' | 'h2' | 'h3';
  className?: string;
  description?: ReactNode;
  children?: ReactNode;
};

const SectionHeader = ({
  subTitle,
  title,
  titleAs = 'h2',
  description,
  children,
  className,
}: SectionHeaderProps) => {
  const TitleTag = titleAs;

  return (
    <div className={classNames(classes.header_wrapper, className)}>
      <div className={classes.header_content}>
        <SubTitle>{subTitle}</SubTitle>
        <TitleTag>{title}</TitleTag>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  );
};

export default SectionHeader;
