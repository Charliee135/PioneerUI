import React from 'react';
import {Text, View} from 'react-native';
import {Radio, RadioGroup} from '@ui-kitten/components';
import {useDispatch} from 'react-redux';
import {persistLanguage, useTranslation} from '../../../i18n';
import {setLanguage} from '../../../store/components/languageSlice';
import type {AppLanguage} from '../../../store/type/languageState';
import {SettingsRow} from '../components/SettingsRow';
import {SettingsScreenLayout} from '../components/SettingsScreenLayout';
import {SettingsSection} from '../components/SettingsSection';
import {styles} from '../styles/preferenceStyle';

const RadioGroupBlock = ({
  title,
  subtitle,
  options,
  selectedIndex,
  onChange,
}: {
  title: string;
  subtitle: string;
  options: string[];
  selectedIndex: number;
  onChange: (index: number) => void;
}) => {
  return (
    <View style={styles.radioBlock}>
      <Text style={styles.radioTitle}>{title}</Text>
      <Text style={styles.radioSubtitle}>{subtitle}</Text>
      <RadioGroup
        selectedIndex={selectedIndex}
        onChange={index => onChange(index)}>
        {options.map((option, index) => (
          <Radio key={option} status="primary" style={index > 0 ? styles.radio : null}>
            {option}
          </Radio>
        ))}
      </RadioGroup>
    </View>
  );
};

export const User_Preference = ({navigation}): React.ReactElement => {
  const dispatch = useDispatch();
  const {getList, language, t} = useTranslation();

  const formatOptions = {
    date: getList('settings.preference.dateFormat.options'),
    distance: getList('settings.preference.distanceFormat.options'),
    time: getList('settings.preference.timeFormat.options'),
  };

  const languageOptions: AppLanguage[] = ['en', 'zh-CN'];

  // 每个偏好组都独立存状态，避免用户切一个选项时误影响到其它设置。
  const [dateFormatIndex, setDateFormatIndex] = React.useState(0);
  const [distanceFormatIndex, setDistanceFormatIndex] = React.useState(1);
  const [timeFormatIndex, setTimeFormatIndex] = React.useState(0);

  const handleLanguageChange = async (index: number) => {
    const nextLanguage = languageOptions[index];

    if (!nextLanguage || nextLanguage === language) {
      return;
    }

    dispatch(setLanguage(nextLanguage));
    await persistLanguage(nextLanguage);
  };

  return (
    <SettingsScreenLayout
      navigation={navigation}
      title={t('settings.preference.title')}
      subtitle={t('settings.preference.subtitle')}
      heroTitle={t('settings.preference.heroTitle')}
      heroDescription={t('settings.preference.heroDescription')}>
      <SettingsSection
        title={t('settings.preference.displayTitle')}
        description={t('settings.preference.displayDescription')}>
        <SettingsRow
          icon="globe-2-outline"
          label={t('settings.preference.language.label')}
          value={t(`common.languages.${language}`)}
          description={t('settings.preference.language.description')}
          showChevron={false}
        />
        <View style={styles.divider} />
        <RadioGroupBlock
          title={t('settings.preference.language.selectorTitle')}
          subtitle={t('settings.preference.language.selectorDescription')}
          options={languageOptions.map(option => t(`common.languages.${option}`))}
          selectedIndex={languageOptions.indexOf(language)}
          onChange={handleLanguageChange}
        />
        <View style={styles.divider} />
        <SettingsRow
          icon="text-outline"
          label={t('settings.preference.fontSize.label')}
          value={t('settings.preference.fontSize.value')}
          description={t('settings.preference.fontSize.description')}
          showChevron={false}
          isLast
        />
      </SettingsSection>

      <SettingsSection
        title={t('settings.preference.formatsTitle')}
        description={t('settings.preference.formatsDescription')}>
        <RadioGroupBlock
          title={t('settings.preference.dateFormat.title')}
          subtitle={t('settings.preference.dateFormat.subtitle')}
          options={formatOptions.date}
          selectedIndex={dateFormatIndex}
          onChange={setDateFormatIndex}
        />
        <View style={styles.divider} />
        <RadioGroupBlock
          title={t('settings.preference.distanceFormat.title')}
          subtitle={t('settings.preference.distanceFormat.subtitle')}
          options={formatOptions.distance}
          selectedIndex={distanceFormatIndex}
          onChange={setDistanceFormatIndex}
        />
        <View style={styles.divider} />
        <RadioGroupBlock
          title={t('settings.preference.timeFormat.title')}
          subtitle={t('settings.preference.timeFormat.subtitle')}
          options={formatOptions.time}
          selectedIndex={timeFormatIndex}
          onChange={setTimeFormatIndex}
        />
      </SettingsSection>
    </SettingsScreenLayout>
  );
};
