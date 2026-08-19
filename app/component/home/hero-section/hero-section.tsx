import { Link } from 'react-router';
import Container from '~/component/common/container/container';
import SubTitle from '~/component/common/sub-title/sub-title';
import Stats from './stats/stats';
import { PagePaths } from '~/constants/navigation';
import classes from './hero-section.module.css';

const HeroSection = () => {
  return (
    <section className={classes.section}>
      <Container>
        <div className={classes.hero_content}>
          <div className={classes.text_block}>
            <SubTitle>Государственный научно-изыскательский институт · с 1972 года</SubTitle>
            <h1>Инженерные изыскания для ключевых объектов Таджикистана</h1>
            <p>
              Геология, геодезия, гидрогеология, сейсмология и аккредитованная лаборатория. Полный
              цикл изысканий для Рогунской ГЭС, высоковольтных ЛЭП, аэропортов и горных автодорог.
            </p>
          </div>

          <div className={classes.button_wrapper}>
            <Link to={PagePaths.Contacts}>
              <div className={classes.icon}></div>Заказать изыскания
            </Link>
            <Link to={PagePaths.Services}>Каталог услуг</Link>
          </div>
        </div>

        <Stats />
      </Container>
    </section>
  );
};

export default HeroSection;