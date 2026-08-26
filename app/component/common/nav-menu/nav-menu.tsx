import { NavLink } from 'react-router';
import { PagePaths } from '~/constants/navigation';
import BurgerButton from '../burger-button/burger-button';

import { useState } from 'react';
import classNames from 'classnames';
import classes from './nav-menu.module.css';
import { useLang } from '~/context/language-context';
import { t } from '~/constants/translations';

export const NavMenuDesktop = () => {
  const { lang } = useLang();

  const navLinks = [
    { to: PagePaths.Home, name: t('nav.home', lang) },
    { to: PagePaths.Services, name: t('nav.services', lang) },
    { to: PagePaths.Projects, name: t('nav.projects', lang) },
    { to: PagePaths.About, name: t('nav.about', lang) },
    { to: PagePaths.Contacts, name: t('nav.contacts', lang) },
    { to: PagePaths.Vacancies, name: t('nav.vacancies', lang) },
  ];

  return (
    <nav className={classes.nav}>
      {navLinks.map((navLink) => (
        <NavLink
          key={navLink.to}
          to={navLink.to}
          className={({ isActive }) => classNames(classes.nav_btn, { [classes.active]: isActive })}>
          {navLink.name}
        </NavLink>
      ))}
    </nav>
  );
};

export const NavMenuMobile = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { lang } = useLang();

  function toggleMenu() {
    setIsMenuOpen((prev) => !prev);
  }

  const navLinks = [
    { to: PagePaths.Home, name: t('nav.home', lang) },
    { to: PagePaths.Services, name: t('nav.services', lang) },
    { to: PagePaths.Projects, name: t('nav.projects', lang) },
    { to: PagePaths.About, name: t('nav.about', lang) },
    { to: PagePaths.Contacts, name: t('nav.contacts', lang) },
    { to: PagePaths.Vacancies, name: t('nav.vacancies', lang) },
  ];

  return (
    <>
      <BurgerButton isOpen={isMenuOpen} onToggle={toggleMenu} />

      <nav className={classNames(classes.mobile_nav, { [classes.opened]: isMenuOpen })}>
        {navLinks.map((navLink) => (
          <NavLink
            key={navLink.name}
            to={navLink.to}
            className={({ isActive }) =>
              classNames(classes.nav_btn, { [classes.active]: isActive })
            }
            onClick={() => {
              setIsMenuOpen(false);
            }}>
            {navLink.name}
          </NavLink>
        ))}
      </nav>
    </>
  );
};
