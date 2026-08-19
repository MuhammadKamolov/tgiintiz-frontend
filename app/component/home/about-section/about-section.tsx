import { Link } from 'react-router';
import Container from '~/component/common/container/container';
import { PagePaths } from '~/constants/navigation';
import SectionHeader from '~/component/common/section-header/section-header';
import classes from './about-section.module.css';

const CERTIFICATES_DATA = [
  { id: 1, code: 'ISO/IEC 17025', title: 'Аккредитация лаборатории' },
  { id: 2, code: 'ISO 9001:2015', title: 'Менеджмент качества' },
  { id: 3, code: '№ РЗ-7 0000442', title: 'Гос. лицензия на изыскания' },
  { id: 4, code: 'СМР-TJ-0842', title: 'Допуск к сейсморазведке' },
];

export const AboutSection = () => {
  return (
    <section className={classes.section}>
      <Container>
        <div className={classes.card_wrapper}>
          <div className={classes.left_content}>
            <SectionHeader
              titleAs="h2"
              subTitle="ДОВЕРИЕ И КАЧЕСТВО"
              title="Аккредитованная лаборатория и государственные лицензии"
              description="Институт работает в соответствии с требованиями ISO/IEC 17025 и обладает полным пакетом лицензий на проведение инженерных изысканий, гидрогеологических работ и сейсмического микрорайонирования."
            />
            <Link to={PagePaths.About} className={classes.about_link}>
              Лицензии и сертификаты <span className={classes.arrow}>↗</span>
            </Link>
          </div>

          <div className={classes.certificates_grid}>
            {CERTIFICATES_DATA.map((item) => (
              <div key={item.id} className={classes.grid_item}>
                <span className={classes.code}>{item.code}</span>
                <p className={classes.title}>{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;