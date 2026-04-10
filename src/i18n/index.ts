import {useMemo} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useSelector} from 'react-redux';
import en from './resources/en';
import zhCN from './resources/zh-CN';
import type {AppLanguage, LanguageRootState} from '../store/type/languageState';

const LANGUAGE_STORAGE_KEY = 'app-language';

const resources = {
  en,
  'zh-CN': zhCN,
} as const;

type TranslationParams = Record<string, string | number>;

type TranslationNode = {
  [key: string]: string | TranslationNode;
};

const isSupportedLanguage = (value: string | null): value is AppLanguage =>
  value === 'en' || value === 'zh-CN';

const getNestedTranslation = (source: TranslationNode, key: string) => {
  return key.split('.').reduce<string | TranslationNode | undefined>((current, part) => {
    if (!current || typeof current === 'string') {
      return undefined;
    }

    return current[part];
  }, source);
};

const interpolate = (template: string, params?: TranslationParams) => {
  if (!params) {
    return template;
  }

  return template.replace(/\{\{(.*?)\}\}/g, (_, rawKey: string) => {
    const trimmedKey = rawKey.trim();
    return String(params[trimmedKey] ?? '');
  });
};

export const getDeviceLanguage = (): AppLanguage => {
  const locale = Intl.DateTimeFormat().resolvedOptions().locale;
  return locale.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en';
};

export const getLocaleForLanguage = (language: AppLanguage): string => {
  return language === 'zh-CN' ? 'zh-CN' : 'en-US';
};

export const getLanguageLabel = (language: AppLanguage): string => {
  return language === 'zh-CN' ? '简体中文' : 'English';
};

export const loadStoredLanguage = async (): Promise<AppLanguage | null> => {
  try {
    const storedLanguage = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isSupportedLanguage(storedLanguage) ? storedLanguage : null;
  } catch {
    return null;
  }
};

export const persistLanguage = async (language: AppLanguage): Promise<void> => {
  try {
    await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // 如果本地持久化失败，仍然保留当前会话中的语言切换结果。
  }
};

export const getInitialLanguage = async (): Promise<AppLanguage> => {
  const storedLanguage = await loadStoredLanguage();
  return storedLanguage ?? getDeviceLanguage();
};

export const translate = (
  language: AppLanguage,
  key: string,
  params?: TranslationParams,
): string => {
  const candidate =
    getNestedTranslation(resources[language] as TranslationNode, key) ??
    getNestedTranslation(resources.en as TranslationNode, key);

  if (typeof candidate !== 'string') {
    return key;
  }

  return interpolate(candidate, params);
};

export const getTranslationList = (
  language: AppLanguage,
  key: string,
): string[] => {
  const candidate =
    getNestedTranslation(resources[language] as TranslationNode, key) ??
    getNestedTranslation(resources.en as TranslationNode, key);

  return Array.isArray(candidate)
    ? candidate.filter(item => typeof item === 'string')
    : [];
};

export const useTranslation = () => {
  const language = useSelector(
    (state: LanguageRootState) => state.language.currentLanguage,
  );

  const t = useMemo(() => {
    return (key: string, params?: TranslationParams) =>
      translate(language, key, params);
  }, [language]);

  const getList = useMemo(() => {
    return (key: string) => getTranslationList(language, key);
  }, [language]);

  return {
    getList,
    language,
    t,
  };
};
