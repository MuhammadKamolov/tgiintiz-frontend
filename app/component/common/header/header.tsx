import Container from '../container/container';
import Logo from '../logo/logo';
import LangSwitcher from '../lang-switcher/lang-switcher';
import { NavMenuDesktop, NavMenuMobile } from '../nav-menu/nav-menu';

import classes from './header.module.css';

const Header = () => {
  return (
    <header className={classes.header}>
      <Container className={classes.container}>
        <Logo />
        <NavMenuDesktop />
        <LangSwitcher />
        <NavMenuMobile />
      </Container>
    </header>
  );
};

export default Header;
