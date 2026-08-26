import { useSearchParams } from 'react-router';
import classNames from 'classnames';

import classes from './category-tabs.module.css';
import { useState } from 'react';
import { getLocalized, type LocalizedText } from '~/constants/translations';
import { useLang } from '~/context/language-context';

export type TabItem = {
  id: number | string;
  label: LocalizedText;
  value: string;
};

type CategoryTabsProps = {
  tabs: TabItem[];
  paramName?: string;
};

export const CategoryTabs = ({ tabs, paramName = 'category' }: CategoryTabsProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentValue = searchParams.get(paramName) || 'all';

  const activeTab = tabs.find((tab) => tab.value === currentValue) || tabs[0];
  const [isOpen, setIsOpen] = useState(false);

  const { lang } = useLang();

  function handleTabClick(value: string) {
    if (value === 'all') {
      setSearchParams({}, { preventScrollReset: true });
      return;
    }
    setSearchParams({ [paramName]: value }, { preventScrollReset: true });
  }
  return (
    <div className={classes.tabs_wrapper}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={classNames(classes.trigger_btn, {
          [classes.active_trigger]: currentValue !== 'all',
        })}>
        <span>{getLocalized(activeTab.label, lang)}</span>
        <svg
          className={classNames(classes.arrow, { [classes.arrow_active]: isOpen })}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      <div className={classNames(classes.dropdown, { [classes.opened]: isOpen })}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={classNames(classes.item_btn, {
              [classes.active_item]: tab.value === currentValue,
            })}
            onClick={() => {
              handleTabClick(tab.value);
              setIsOpen(false);
            }}>
            <span>{getLocalized(tab.label, lang)}</span>
            {tab.value === currentValue && <span className={classes.check_mark}>✓</span>}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryTabs;
