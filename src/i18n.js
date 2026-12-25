import { createContext, useContext } from 'react';

export const LangContext = createContext('en');

export const isHomePath = pathname => /^\/(fr\/?)?$/.test(pathname);

/** t('English', 'Français') returns the text for the current page's language. */
export const useLang = () => {
  const lang = useContext(LangContext);
  return { lang, t: (en, fr) => (lang === 'fr' ? fr : en) };
};
