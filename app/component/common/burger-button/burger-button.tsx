import type { FC } from 'react';

import classes from './burger-button.module.css';
import classNames from 'classnames';

type BurgerButtonProps = {
  isOpen: boolean;
  onToggle: () => void;
};

const BurgerButton: FC<BurgerButtonProps> = ({ isOpen, onToggle }) => {
  return (
    <div className={classNames(classes.hamburger_menu, { [classes.opened]: isOpen })}>
      <button type="button" onClick={onToggle}>
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  );
};

export default BurgerButton;
