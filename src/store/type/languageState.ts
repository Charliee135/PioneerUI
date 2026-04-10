export type AppLanguage = 'en' | 'zh-CN';

export interface LanguageState {
  currentLanguage: AppLanguage;
}

export interface LanguageRootState {
  language: LanguageState;
}
