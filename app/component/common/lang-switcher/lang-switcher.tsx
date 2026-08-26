import { useState } from 'react';
import classes from './lang-switcher.module.css';
import classNames from 'classnames';
import { useLang } from '~/context/language-context';

type LangKey = 'ru' | 'en' | 'tj';

const langData: Record<LangKey, string> = {
  ru: 'RU',
  en: 'EN',
  tj: 'TJ',
};

const LangSwitcher = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang } = useLang();

  const langKeyList = Object.keys(langData) as LangKey[];
  const filteredLang = langKeyList.filter((key) => key !== lang);

  function toggleDropDown() {
    setIsOpen((prev) => !prev);
  }

  function closeDropDown() {
    setIsOpen(false);
  }

  function selectLang(newLang: LangKey) {
    setLang(newLang);
    closeDropDown();
  }

  return (
    <div className={classes.lang_wrapper}>
      <button type="button" onClick={toggleDropDown} className={classes.curr_lang}>
        {langData[lang]}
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
