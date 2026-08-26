import SubTitle from '~/component/common/sub-title/sub-title';
import classes from './geological-section.module.css';
import type { GeologicalLayer } from '~/types/project';
import { useLang } from '~/context/language-context';
import { getLocalized, t } from '~/constants/translations';

type GeologicalSectionProps = {
  items?: GeologicalLayer[];
};

export const GeologicalSection = ({ items }: GeologicalSectionProps) => {
  if (!items || items.length === 0) return null;
  const { lang } = useLang();

  return (
    <div className={classes.geological_block}>
      <SubTitle>{t('project.geological_section_title', lang)}</SubTitle>
      <div className={classes.table_wrapper}>
        <table className={classes.table}>
          <thead>
            <tr className={classes.table_row}>
              <th className={classes.header_cell}>{t('project.geological_layer', lang)}</th>
              <th className={classes.header_cell}>{t('project.geological_depth', lang)}</th>
              <th className={classes.header_cell}>{t('project.geological_soil_type', lang)}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className={classes.table_row}>
                <td className={classes.cell}>{getLocalized(item.layer, lang)}</td>
                <td className={classes.cell}>{getLocalized(item.depth, lang)}</td>
                <td className={classes.cell}>{getLocalized(item.soilType, lang)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GeologicalSection;
