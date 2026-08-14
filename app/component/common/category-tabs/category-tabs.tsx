import { useSearchParams } from 'react-router';
import classNames from 'classnames';

import classes from './category-tabs.module.css';

export type TabItem = {
  id: number | string;
  label: string;
  value: string;
};

type CategoryTabsProps = {
  tabs: TabItem[];
  paramName?: string;
};

export const CategoryTabs = ({ tabs, paramName = 'category' }: CategoryTabsProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentValue = searchParams.get(paramName) || 'all';

  function handleTabClick(value: string) {
    if (value === 'all') {
      setSearchParams({});
      return;
    }
    setSearchParams({ [paramName]: value });
  }
  return (
    <div className={classes.tabs_wrapper}>
      {tabs.map((tab) => (
        <button
          type="button"
          key={tab.id}
          onClick={() => handleTabClick(tab.value)}
          className={classNames(classes.tab_btn, {
            [classes.active]: currentValue === tab.value,
          })}>
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
