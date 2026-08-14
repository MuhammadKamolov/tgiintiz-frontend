import { useState } from 'react';
import classes from './lang-switcher.module.css';
import classNames from 'classnames';

type LangKey = 'ru' | 'en' | 'tj';

const langData: Record<LangKey, string> = {
  ru: 'RU',
  en: 'EN',
  tj: 'TJ',
};

const LangSwitcher = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState<LangKey>('ru');

  const langKeyList = Object.keys(langData) as LangKey[];
  const filteredLang = langKeyList.filter((key) => key !== currentLang);

  function toggleDropDown() {
    setIsOpen((prev) => !prev);
  }

  function closeDropDown() {
    setIsOpen(false);
  }

  function selectLang(lang: LangKey) {
    setCurrentLang(lang);
    closeDropDown();
  }

  return (
    <div className={classes.lang_wrapper}>
      <button type="button" onClick={toggleDropDown} className={classes.curr_lang}>
        {langData[currentLang]}
      </button>
      <div className={classNames(classes.list, { [classes.opened]: isOpen })}>
        {filteredLang.map((lang) => (
          <button type="button" onClick={() => selectLang(lang)} key={lang}>
            {langData[lang]}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LangSwitcher;
