import SubTitle from '~/component/common/sub-title/sub-title';
import { t } from '~/constants/translations';
import { useLang } from '~/context/language-context';
import type { ProjectServiceItem } from '~/types/project';

import classes from './work-scope.module.css';

type WorkScopeProps = {
  items?: ProjectServiceItem[];
};

export const WorkScope = ({ items }: WorkScopeProps) => {
  const { lang } = useLang();

  if (!items || items.length === 0) return null;

  return (
    <div className={classes.scope_block}>
      <SubTitle>{t('project.work_scope', lang) || 'ОБЪЕМ РАБОТ'}</SubTitle>
      <div className={classes.scope_grid}>
        {items.map((service) => (
          <div key={service.id} className={classes.grid_item}>
            <span className={classes.check_icon}></span>
            <p className={classes.item_text}>{service.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkScope;