import {Divider, Icon, Toggle, ToggleProps, Modal} from '@ui-kitten/components';
import React, {useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {styles} from '../styles/accountStyle';

const useToggleState = (initialState = true): ToggleProps => {
  const [checked, setChecked] = React.useState(initialState);

  const onCheckedChange = (isChecked): void => {
    setChecked(isChecked);
  };

  return {checked, onChange: onCheckedChange};
};

const Card = ({cancel}) => {
  return (
    <View style={styles.cardContainer}>
      <Text style={styles.title}>Change the bound phone number ?</Text>
      <Text style={styles.cardContext}>
        The currently bound phone number is
      </Text>
      <Text style={styles.phone}>+86 177****7093</Text>
      <View style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.button} onPress={cancel}>
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Confirm</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export const Account = ({navigation}): React.ReactElement => {
  const infoToggleState = useToggleState();
  const [phoneVisible, setPhoneVisible] = useState(false);
  return (
    <>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}>
            <Icon name="arrow-ios-back" width={33} height={33} />
          </TouchableOpacity>
          <Text style={styles.headerText}>Account</Text>
        </View>

        <View style={styles.body}>
          <View style={styles.bodyContainer}>
            <TouchableOpacity
              style={styles.rowContainer}
              onPress={() => setPhoneVisible(true)}>
              <Text style={styles.Text}>Phone</Text>
              <View style={styles.rowRight}>
                <Text style={styles.context}>+86 177****7093</Text>
                <Icon
                  name="arrow-ios-forward"
                  width={15}
                  height={15}
                  fill="grey"
                />
              </View>
            </TouchableOpacity>
            <Divider />

            <TouchableOpacity
              style={styles.rowContainer}
              onPress={() => navigation.navigate('Password')}>
              <Text style={styles.Text}>Password</Text>
              <View style={styles.rowRight}>
                <Text style={styles.context}>未设置</Text>
                <Icon
                  name="arrow-ios-forward"
                  width={15}
                  height={15}
                  fill="grey"
                />
              </View>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={styles.rowContainer}>
              <Text style={styles.Text}>Identity verification</Text>
              <View style={styles.rowRight}>
                <Text style={styles.context}>未绑定</Text>
                <Icon
                  name="arrow-ios-forward"
                  width={15}
                  height={15}
                  fill="grey"
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.body}>
          <View style={styles.bodyContainer}>
            <TouchableOpacity style={styles.rowContainer}>
              <Text style={styles.Text}>Email</Text>
              <View style={styles.rowRight}>
                <Text style={styles.context}>Charlieeee2022@163.com</Text>
                <Icon
                  name="arrow-ios-forward"
                  width={15}
                  height={15}
                  fill="grey"
                />
              </View>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity
              style={styles.rowContainer}
              onPress={() => navigation.navigate('Account')}>
              <Text style={styles.Text}>Wechat</Text>
              <View style={styles.rowRight}>
                <Text style={styles.context}>TiAmo</Text>
                <Icon
                  name="arrow-ios-forward"
                  width={15}
                  height={15}
                  fill="grey"
                />
              </View>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity
              style={styles.rowContainer}
              onPress={() => navigation.navigate('Account')}>
              <Text style={styles.Text}>Apple</Text>
              <View style={styles.rowRight}>
                <Text style={styles.context}>Charliee</Text>
                <Icon
                  name="arrow-ios-forward"
                  width={15}
                  height={15}
                  fill="grey"
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.body}>
          <View style={styles.bodyContainer}>
            <View style={styles.rowContainer}>
              <Text style={styles.Text}>Remember login information</Text>
              <Toggle status="info" {...infoToggleState} />
            </View>
          </View>
        </View>

        <View style={styles.body}>
          <View style={styles.bodyContainer}>
            <TouchableOpacity style={styles.footContainer}>
              <Text style={styles.footText}>Delete account</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Modal visible={phoneVisible} backdropStyle={styles.backdrop}>
          <Card cancel={() => setPhoneVisible(false)} />
        </Modal>
      </View>
    </>
  );
};
