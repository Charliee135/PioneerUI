import React, {useMemo, useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {Icon, Input} from '@ui-kitten/components';
import {SettingsInfoCard} from '../components/SettingsInfoCard';
import {SettingsScreenLayout} from '../components/SettingsScreenLayout';
import {settingsTheme} from '../constants/theme';
import {styles} from '../styles/passwordStyle';

type PasswordEyeProps = {
  secure: boolean;
  onPress: () => void;
};

const PasswordEye = ({
  secure,
  onPress,
}: PasswordEyeProps): React.ReactElement => {
  return (
    <TouchableOpacity onPress={onPress}>
      <Icon
        name={secure ? 'eye-off-2-outline' : 'eye-outline'}
        width={22}
        height={22}
        fill={settingsTheme.colors.textMuted}
      />
    </TouchableOpacity>
  );
};

const validatePassword = (password: string) => {
  const hasLetters = /[a-zA-Z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSymbols = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const typeCount = [hasLetters, hasNumbers, hasSymbols].filter(Boolean).length;

  return password.length >= 8 && password.length <= 20 && typeCount >= 2;
};

export const Password = ({navigation}): React.ReactElement => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isNewPasswordSecure, setIsNewPasswordSecure] = useState(true);
  const [isConfirmPasswordSecure, setIsConfirmPasswordSecure] = useState(true);
  const [error, setError] = useState('');

  const isSubmitEnabled = useMemo(() => {
    return Boolean(newPassword && confirmPassword);
  }, [confirmPassword, newPassword]);

  const handleSubmit = () => {
    // Password checks stay centralized so the rule is easy to reuse later.
    if (!validatePassword(newPassword)) {
      setError(
        'Password must be 8-20 characters and include at least 2 of: letters, numbers or symbols.',
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setError('');
  };

  return (
    <SettingsScreenLayout
      navigation={navigation}
      title="Set password"
      subtitle="Update your sign in password"
      heroTitle="Use a stronger password"
      heroDescription="A good password should be long enough, varied enough and easy for you to manage securely.">
      <SettingsInfoCard
        eyebrow="Tips"
        title="Password requirements"
        description="Use 8 to 20 characters and include at least two character types from letters, numbers and special symbols."
      />

      <View style={styles.formCard}>
        <Input
          style={styles.input}
          status="basic"
          placeholder="Input new password"
          secureTextEntry={isNewPasswordSecure}
          value={newPassword}
          accessoryRight={() => (
            <PasswordEye
              secure={isNewPasswordSecure}
              onPress={() => setIsNewPasswordSecure(currentValue => !currentValue)}
            />
          )}
          onChangeText={setNewPassword}
        />

        <Input
          style={styles.input}
          status={error ? 'danger' : 'basic'}
          placeholder="Confirm new password"
          caption={error}
          secureTextEntry={isConfirmPasswordSecure}
          value={confirmPassword}
          accessoryRight={() => (
            <PasswordEye
              secure={isConfirmPasswordSecure}
              onPress={() =>
                setIsConfirmPasswordSecure(currentValue => !currentValue)
              }
            />
          )}
          onChangeText={setConfirmPassword}
        />

        <TouchableOpacity
          disabled={!isSubmitEnabled}
          onPress={handleSubmit}
          style={[
            styles.submitButton,
            isSubmitEnabled ? styles.submitButtonEnabled : null,
          ]}>
          <Text style={styles.submitButtonText}>Finish</Text>
        </TouchableOpacity>
      </View>
    </SettingsScreenLayout>
  );
};
