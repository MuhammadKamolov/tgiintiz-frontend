import { NavLink } from 'react-router';
import { PagePaths } from '~/constants/navigation';
import BurgerButton from '../burger-button/burger-button';

import { useState } from 'react';
import classNames from 'classnames';
import classes from './nav-menu.module.css';

const navLinks = [
  {
    to: PagePaths.Home,
    name: 'Главная',
  },
  {
    to: PagePaths.Services,
    name: 'Услуги',
  },
  {
    to: PagePaths.Projects,
    name: 'Проекты',
  },
  {
    to: PagePaths.About,
    name: 'О институте',
  },
  {
    to: PagePaths.Contacts,
    name: 'Контакты',
  },
];

export const NavMenuDesktop = () => {
  return (
    <nav className={classes.nav}>
      {navLinks.map((navLink) => (
        <NavLink
          key={navLink.name}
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

  function toggleMenu() {
    setIsMenuOpen((prev) => !prev);
  }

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
