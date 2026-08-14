import SubTitle from '~/component/common/sub-title/sub-title';
import classes from './geological-section.module.css';
import type { GeologicalLayer } from '~/types/project';

type GeologicalSectionProps = {
  items?: GeologicalLayer[];
};

export const GeologicalSection = ({ items }: GeologicalSectionProps) => {
  if (!items || items.length === 0) return null;

  return (
    <div className={classes.geological_block}>
      <SubTitle>Инженерно-геологический разрез</SubTitle>
      <div className={classes.table_wrapper}>
        <table className={classes.table}>
          <thead>
            <tr className={classes.table_row}>
              <th className={classes.header_cell}>СЛОЙ</th>
              <th className={classes.header_cell}>ГЛУБИНА</th>
              <th className={classes.header_cell}>ТИП ГРУНТА</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className={classes.table_row}>
                <td className={classes.cell}>{item.layer}</td>
                <td className={classes.cell}>{item.depth}</td>
                <td className={classes.cell}>{item.soilType}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GeologicalSection;
