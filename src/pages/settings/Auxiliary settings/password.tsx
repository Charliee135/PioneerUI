import React, {useCallback, useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {styles} from '../styles/passwordStyle';
import {Icon, Input, InputProps} from '@ui-kitten/components';

const useInputState = (initialValue = ''): InputProps => {
  const [value, setValue] = React.useState(initialValue);
  return {value, onChangeText: setValue};
};

export const Password = ({navigation}): React.ReactElement => {
  const newPasswordState = useInputState();
  const confirmPasswordState = useInputState();
  const [newEyeClose, setNewEyeClose] = useState(true);
  const [confirmEyeClose, setConfirmEyeClose] = useState(true);
  const [error, setError] = useState('');

  //验证密码格式
  const validatePassword = (password: string) => {
    const types = {
      letters: /[a-zA-Z]/.test(password),
      numbers: /\d/.test(password),
      symbols: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    };

    const typesCount = Object.values(types).filter(Boolean).length;

    return password.length >= 8 && password.length <= 20 && typesCount >= 2;
  };

  const isButtonEnabled = useCallback(() => {
    return newPasswordState.value && confirmPasswordState.value;
  }, [newPasswordState.value, confirmPasswordState.value]);

  const handleSubmit = () => {
    if (!validatePassword(newPasswordState.value)) {
      setError(
        'Password must be 8-20 characters and contain at least 2 types of characters (letters, numbers, symbols)',
      );
      return;
    }

    if (newPasswordState.value !== confirmPasswordState.value) {
      setError('Passwords do not match');
      return;
    }

    setError('');
    // Handle successful password change here
  };

  const buttonStyle = {
    ...styles.button,
    backgroundColor: isButtonEnabled() ? '#3EA1FA' : '#98D7FE',
  };

  // eslint-disable-next-line react/no-unstable-nested-components
  const Eye = ({eyeClose, setEyeClose}) => {
    return (
      <TouchableOpacity onPress={() => setEyeClose(!eyeClose)}>
        <Icon
          name={eyeClose ? 'eye-off-2-outline' : 'eye-outline'}
          width={28}
          height={28}
          fill="grey"
        />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-ios-back" width={33} height={33} />
        </TouchableOpacity>
        <Text style={styles.headerText}>Set password</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.bodyWrapper}>
          <Input
            style={styles.input}
            status="basic"
            placeholder="Input new password"
            secureTextEntry={newEyeClose}
            accessoryRight={
              <Eye eyeClose={newEyeClose} setEyeClose={setNewEyeClose} />
            }
            {...newPasswordState}
          />
          <Input
            style={[styles.input, {marginBottom: error ? 15 : 0}]}
            status={error ? 'danger' : 'basic'}
            placeholder="Confirm new password"
            caption={error ? error : ''}
            secureTextEntry={confirmEyeClose}
            accessoryRight={
              <Eye
                eyeClose={confirmEyeClose}
                setEyeClose={setConfirmEyeClose}
              />
            }
            {...confirmPasswordState}
          />
          <View style={styles.textWrapper}>
            <Text style={styles.info}>
              Password of 8-20 characters, including at least 2 types of English
              letters, numbers, and special symbols
            </Text>
          </View>

          <View>
            <TouchableOpacity
              style={buttonStyle}
              onPress={handleSubmit}
              disabled={!isButtonEnabled()}>
              <Text style={styles.buttonText}>Finish</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};
