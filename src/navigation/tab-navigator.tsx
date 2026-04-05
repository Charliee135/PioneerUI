import React from 'react';
import {View} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Home} from '../pages/home/home';
import {Map} from '../pages/map';
import {PartnerPost} from '../pages/social';
import {Person} from '../pages/settings';
import FloatingTabBar from './tab-bar';

const Tab = createBottomTabNavigator();

const EmptyScreen = () => <View />;

export const TabNavigator = (): React.ReactElement => {
  return (
    <Tab.Navigator
      initialRouteName="home"
      screenOptions={{
        headerShown: false,
      }}
      tabBar={props => <FloatingTabBar {...props} />}>
      <Tab.Screen name="home" component={Home} />
      <Tab.Screen name="map" component={Map} />
      <Tab.Screen
        name="plannerEntry"
        component={EmptyScreen}
        listeners={({navigation}) => ({
          tabPress: event => {
            event.preventDefault();
            // 保留一个真实的中间 tab 位，方便自定义底栏布局对齐，
            // 但点击时始终跳到根栈中的主操作页面。
            navigation.getParent()?.navigate('main' as never);
          },
        })}
      />
      <Tab.Screen name="social" component={PartnerPost} />
      <Tab.Screen name="setting" component={Person} />
    </Tab.Navigator>
  );
};
