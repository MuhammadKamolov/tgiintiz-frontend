import type { ReactNode } from 'react';
import classes from './section-header.module.css';
import SubTitle from '../sub-title/sub-title';
import classNames from 'classnames';
import { getLocalized, type LocalizedText } from '~/constants/translations';
import { useLang } from '~/context/language-context';

type SectionHeaderProps = {
  subTitle: LocalizedText;
  title: string;
  titleAs: 'h1' | 'h2' | 'h3';
  className?: LocalizedText;
  description?: LocalizedText;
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
  const { lang } = useLang();

  return (
    <div className={classNames(classes.header_wrapper, className)}>
      <div className={classes.header_content}>
        <SubTitle>{getLocalized(subTitle, lang)}</SubTitle>
        <TitleTag>{getLocalized(title, lang)}</TitleTag>
        {description && <p>{getLocalized(description, lang)}</p>}
      </div>
      {children}
    </div>
  );
};

export default SectionHeader;
