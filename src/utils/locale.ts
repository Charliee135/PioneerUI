import {getLocaleForLanguage} from '../i18n';
import type {AppLanguage} from '../store/type/languageState';

export const formatMonthDay = (date: Date, language: AppLanguage): string => {
  return new Intl.DateTimeFormat(getLocaleForLanguage(language), {
    month: 'numeric',
    day: 'numeric',
  }).format(date);
};
