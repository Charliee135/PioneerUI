import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {styles} from '../styles/preferencesStyle';
import {Divider, Icon, Radio, RadioGroup} from '@ui-kitten/components';

export const User_Preference = ({navigation}): React.ReactElement => {
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-ios-back" width={33} height={33} />
        </TouchableOpacity>
        <Text style={styles.title}>User preference</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.bodyContainer}>
          <TouchableOpacity style={styles.rowContainer}>
            <Text style={styles.Text}>Multi-language</Text>
            <View style={styles.rowRight}>
              <Text style={styles.context}>English</Text>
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
            <Text style={styles.Text}>FontSize</Text>
            <View style={styles.rowRight}>
              <Text style={styles.context}>Small</Text>
              <Icon
                name="arrow-ios-forward"
                width={15}
                height={15}
                fill="grey"
              />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.body}>
          <View style={styles.bodyContainer}>
            <View style={styles.radioWrapper}>
              <Text style={styles.Text}>Date Format</Text>
              <View style={styles.radioContainer}>
                <RadioGroup
                  selectedIndex={selectedIndex}
                  onChange={index => setSelectedIndex(index)}>
                  <Radio status="info">
                    <Text style={styles.radioText}>Month/Day (e.g. 3/21)</Text>
                  </Radio>
                  <Radio status="info" style={styles.radio}>
                    Day/Month (e.g. 21/3)
                  </Radio>
                </RadioGroup>
              </View>
            </View>
            <Divider />
            <View style={[styles.radioWrapper, {marginTop: 10}]}>
              <Text style={styles.Text}>Distance Format</Text>
              <View style={styles.radioContainer}>
                <RadioGroup
                  selectedIndex={selectedIndex}
                  onChange={index => setSelectedIndex(index)}>
                  <Radio status="info">
                    <Text style={styles.radioText}>Miles (e.g. 50mi)</Text>
                  </Radio>
                  <Radio status="info" style={styles.radio}>
                    Kilometers (e.g. 80km)
                  </Radio>
                </RadioGroup>
              </View>
            </View>
            <Divider />
            <View style={[styles.radioWrapper, {marginTop: 10}]}>
              <Text style={styles.Text}>Time Format</Text>
              <View style={styles.radioContainer}>
                <RadioGroup
                  selectedIndex={selectedIndex}
                  onChange={index => setSelectedIndex(index)}>
                  <Radio status="info">
                    <Text style={styles.radioText}>12-hour (e.g. 2:00 PM)</Text>
                  </Radio>
                  <Radio status="info" style={styles.radio}>
                    24-hour (e.g. 14:00)
                  </Radio>
                </RadioGroup>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};
