import SubTitle from '~/component/common/sub-title/sub-title';
import classes from './work-scope.module.css';
import { useLang } from '~/context/language-context';
import { getLocalized, t, type LocalizedText } from '~/constants/translations';

type WorkScopeProps = {
  items?: LocalizedText[];
};

export const WorkScope = ({ items }: WorkScopeProps) => {
  if (!items || items.length === 0) return null;
  const { lang } = useLang();

  return (
    <div className={classes.scope_block}>
      <SubTitle>{t('project.work_scope', lang) || 'ОБЪЕМ РАБОТ'}</SubTitle>
      <div className={classes.scope_grid}>
        {items.map((text, index) => (
          <div key={index} className={classes.grid_item}>
            <span className={classes.check_icon}></span>
            <p className={classes.item_text}>{getLocalized(text, lang)}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkScope;