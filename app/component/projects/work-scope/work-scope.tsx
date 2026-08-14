import SubTitle from '~/component/common/sub-title/sub-title';
import classes from './work-scope.module.css';

type WorkScopeProps = {
  items?: string[];
};

export const WorkScope = ({ items }: WorkScopeProps) => {
  if (!items || items.length === 0) return null;

  return (
    <div className={classes.scope_block}>
      <SubTitle>ОБЪЕМ РАБОТ</SubTitle>
      <div className={classes.scope_grid}>
        {items.map((text) => (
          <div key={text} className={classes.grid_item}>
            <span className={classes.check_icon}>✓</span>
            <p className={classes.item_text}>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkScope;
