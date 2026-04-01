import React from 'react';
import {ScrollView, Text, View, Image, TouchableOpacity} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles/settingStyle';
import {Divider, Icon} from '@ui-kitten/components';
import {LastTrip} from './lastTrip';

const avatar = require('../../../assets/Image/BgImg/R.32618df78f87483426195d6ece8ee813.jpeg');

export const Person = ({navigation}): React.ReactElement => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.bgView}>
          <Icon
            name="more-horizontal"
            width={33}
            height={33}
            fill="black"
            style={{marginLeft: 12, marginTop: 10}}
          />
        </View>
        <View style={styles.contentWrapper}>
          <View style={styles.avatarContainer}>
            <Image source={avatar} style={styles.avatar} />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.userName}>陈爱琳</Text>
            <Text style={styles.fakeName}>Charlieeeee2022@163.com</Text>
            <View style={styles.subsContainer}>
              <View style={[styles.subscript, {right: 20}]}>
                <Text>0</Text>
                <Text>粉丝数量</Text>
              </View>
              <View style={styles.subscript}>
                <Text>0</Text>
                <Text>正在关注</Text>
              </View>
              <View style={[styles.subscript, {left: 20}]}>
                <Text>0</Text>
                <Text>已寻搭子</Text>
              </View>
            </View>
          </View>
          <View style={styles.content}>
            <LastTrip navigation={navigation} />
            <View>
              <TouchableOpacity
                style={styles.choiceWrapper}
                onPress={() => navigation.navigate('OrderPage')}>
                <View style={styles.choiceLeft}>
                  <Icon
                    name="link-2-outline"
                    width={30}
                    height={30}
                    fill="#333"
                  />
                  <Text style={styles.title}>Orders</Text>
                </View>
                <View>
                  <Icon
                    name="arrowhead-right-outline"
                    width={25}
                    height={25}
                    fill="#333"
                  />
                </View>
              </TouchableOpacity>
              <Divider style={styles.divider} />
            </View>
            <View>
              <View style={styles.choiceWrapper}>
                <View style={styles.choiceLeft}>
                  <Icon
                    name="gift-outline"
                    width={30}
                    height={30}
                    fill="#333"
                  />
                  <Text style={styles.title}>Wishlist</Text>
                </View>
                <TouchableOpacity>
                  <Icon
                    name="arrowhead-right-outline"
                    width={25}
                    height={25}
                    fill="#333"
                  />
                </TouchableOpacity>
              </View>
              <Divider style={styles.divider} />
            </View>
            <View>
              <TouchableOpacity
                style={styles.choiceWrapper}
                onPress={() => navigation.navigate('Settings')}>
                <View style={styles.choiceLeft}>
                  <Icon
                    name="settings-2-outline"
                    width={30}
                    height={30}
                    fill="#333"
                  />
                  <Text style={styles.title}>Setting</Text>
                </View>
                <TouchableOpacity>
                  <Icon
                    name="arrowhead-right-outline"
                    width={25}
                    height={25}
                    fill="#333"
                  />
                </TouchableOpacity>
              </TouchableOpacity>
              <Divider style={styles.divider} />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
