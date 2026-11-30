import { Link } from 'react-router';
import { PagePaths } from '~/constants/navigation';
import { t } from '~/constants/translations';
import { useAuth } from '~/context/auth-context';
import { useLang } from '~/context/language-context';
import Container from '../container/container';
import LangSwitcher from '../lang-switcher/lang-switcher';
import Logo from '../logo/logo';
import { NavMenuDesktop, NavMenuMobile } from '../nav-menu/nav-menu';

import classes from './header.module.css';

const Header = () => {
  const { lang } = useLang();
  const { user, isAuthenticated, isLoading } = useAuth();

  const shortEmail = user?.email ? user.email.split('@')[0] : '';

  return (
    <header className={classes.header}>
      <Container className={classes.container}>
        <Logo />
        <NavMenuDesktop />
        <Link to={PagePaths.Cabinet} className={classes.cabinet_btn}>
          {!isLoading && isAuthenticated ? shortEmail : t('nav.login', lang)}
        </Link>
        <LangSwitcher />
        <NavMenuMobile />
      </Container>
    </header>
  );
};

export default Header;