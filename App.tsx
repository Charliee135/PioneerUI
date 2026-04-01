import React from 'react';
import {Image, TouchableOpacity, View, StyleSheet, Text} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {
  ApplicationProvider,
  Icon,
  IconRegistry,
  TabBar,
  Tab as ITab,
} from '@ui-kitten/components';
import * as eva from '@eva-design/eva';
import * as material from '@eva-design/material';
import {Provider} from 'react-redux';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import store from './src/store';
import AI from './src/pages/AI/main';
import {EvaIconsPack} from '@ui-kitten/eva-icons';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {DayRoute} from './src/pages/AI/day-routes/day-route';
import {Theme} from './src/pages/AI/theme';
import {Detail} from './src/pages/AI/route-details/detail';
// import {SpotsDetail} from './src/pages/AI/spotsDetail';
import {Hotel} from './src/pages/hotel/hotel';
import {Social} from './src/pages/social/components/socialPost';
import {HotelDetail} from './src/pages/hotel/hotelDetail';
import {Home} from './src/pages/home/home';
import {Person} from './src/pages/settings/person-setting';
import {StartingPoint} from './src/pages/AI/day-routes/components/starting-point';
import {Restaurant} from './src/pages/restaurant/restaurant';
import {RestaurantDetail} from './src/pages/restaurant/restaurant-detail';
import {Agenda} from './src/pages/AI/self-plan/agenda';
import {PartnerPost} from './src/pages/social/index';
import {Chat} from './src/pages/social/chat';
// import {SocialContent} from './src/pages/social/social';
import {Likes} from './src/pages/social/backstage/likes';
import {Comments} from './src/pages/social/backstage/comments';
import {Subscriptions} from './src/pages/social/backstage/subscription';
import {PartnerDetail} from './src/pages/social/partnerDetail/partnerDetail';
import {PartnerChat} from './src/pages/social/partnerDetail/partnerChat';
import {Map} from './src/pages/map/index';
import {Spots} from './src/pages/AI/spots';
import {DetailRoute} from './src/pages/detail-route/routes';
import {SocialHome} from './src/pages/social/searchPage';
import {Settings} from './src/pages/settings/setting';
import {Account} from './src/pages/settings/Auxiliary settings/account';
import {User_Preference} from './src/pages/settings/Auxiliary settings/preference';
import {Notifications} from './src/pages/settings/Auxiliary settings/notifications';
import {Mailboxes} from './src/pages/settings/Auxiliary settings/mailbox';
import {Password} from './src/pages/settings/Auxiliary settings/password';
import {Order_Page} from './src/pages/settings/orders/orderPage';

// AMapSdk.init(
//   Platform.select({
//     android: '801b5026ff92dce68a2a8e985022bb17',
//     ios: '30d16160e929a491f60096b19c1ba4e3',
//   }),
// );

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const TopTab = createMaterialTopTabNavigator();

const hotelIcon = require('./assets/Icon/tabbar/School.png');

// const TopTabBar = ({navigation, state}) => (
//   <TabBar
//     selectedIndex={state.index}
//     onSelect={index => {
//       if (state.routeNames[index] === 'Search') {
//         navigation.navigate('SocialHome');
//       } else {
//         navigation.navigate(state.routeNames[index]);
//       }
//     }}
//     style={{
//       backgroundColor: 'white',
//       height: 55,
//       alignItems: 'center',
//       justifyContent: 'center',
//       borderBottomWidth: 0.6,
//       borderBottomColor: '#cccccc',
//     }}
//     indicatorStyle={{height: 0}}>
//     <ITab title={() => <Text style={styles.topText}>Messages</Text>} />
//     <ITab title={() => <Text style={styles.topText}>Partner</Text>} />
//     <ITab
//       title={() => (
//         <Icon
//           name="search-outline"
//           width={25}
//           height={25}
//           fill="black"
//           style={{marginLeft: 20}}
//         />
//       )}
//     />
//   </TabBar>
// );

// const EmptyComponent = () => {
//   return <View></View>;
// };

// export const TopTabNavigator = () => (
//   <TopTab.Navigator
//     initialRouteName="Partner"
//     tabBar={props => <TopTabBar {...props} />}>
//     <TopTab.Screen name="Chat" component={Chat} />
//     <TopTab.Screen name="Partner" component={PartnerPost} />
//     <TopTab.Screen
//       name="Search"
//       component={EmptyComponent}
//       listeners={({navigation}) => ({
//         tabPress: e => {
//           e.preventDefault();
//           navigation.navigate('SocialHome');
//         },
//       })}
//     />
//   </TopTab.Navigator>
// );

const TabNavigator = ({navigation}) => (
  <Tab.Navigator
    initialRouteName="home"
    screenOptions={{
      headerShown: false,
      tabBarStyle: {
        position: 'absolute',
        backgroundColor: '#fff',
        borderTopColor: '#e6e6e6',
        height: 60,
        paddingBottom: 0,
      },
      tabBarIconStyle: {
        marginTop: 5,
      },
      tabBarLabelStyle: {
        fontSize: 13,
        fontWeight: '500',
        marginTop: 0,
        color: 'black',
      },
      tabBarItemStyle: {
        paddingTop: 5,
        paddingBottom: 5,
        height: '100%',
        justifyContent: 'center',
      },
    }}>
    <Tab.Screen
      name="home"
      component={Home}
      options={{
        tabBarIcon: ({focused}) => (
          <Icon name="home-outline" width={30} height={30} />
        ),
        tabBarLabel: 'Home',
      }}
    />
    <Tab.Screen
      name="map"
      component={Map}
      options={{
        tabBarIcon: ({focused}) => (
          <Image source={hotelIcon} style={{width: 30, height: 30}} />
        ),
        tabBarLabel: 'Map',
      }}
    />
    <Tab.Screen
      name="plus"
      component={() => null}
      options={{
        tabBarIcon: ({focused}) => (
          <View style={styles.plusContainer}>
            <TouchableOpacity
              onPress={() => navigation.navigate('main')}
              style={styles.plusButton}>
              <Icon name="plus-circle-outline" style={styles.plusIcon} />
            </TouchableOpacity>
          </View>
        ),
        tabBarLabel: () => null,
      }}
      listeners={({navigation}) => ({
        tabPress: e => {
          e.preventDefault();
          navigation.navigate('main');
        },
      })}
    />
    <Tab.Screen
      name="social"
      component={PartnerPost}
      options={{
        tabBarIcon: ({focused}) => (
          <Image source={hotelIcon} style={{width: 30, height: 30}} />
        ),
        tabBarLabel: 'Social',
      }}
    />
    {/* 暂时注释掉 SocialContent，后续可以恢复
    <Tab.Screen
      name="social"
      component={SocialContent}
      options={{
        tabBarIcon: ({focused}) => (
          <Image source={hotelIcon} style={{width: 30, height: 30}} />
        ),
        tabBarLabel: 'Social',
      }}
    />
    */}
    <Tab.Screen
      name="setting"
      component={Person}
      options={{
        tabBarIcon: ({focused}) => (
          <Image source={hotelIcon} style={{width: 30, height: 30}} />
        ),
        tabBarLabel: 'Setting',
      }}
    />
  </Tab.Navigator>
);

const App = () => (
  <GestureHandlerRootView style={{flex: 1}}>
    <SafeAreaProvider>
      <Provider store={store}>
        <NavigationContainer>
          <IconRegistry icons={EvaIconsPack} />
          <ApplicationProvider {...eva} theme={material.light}>
            <Stack.Navigator initialRouteName="TabNavigator">
            <Stack.Screen
              name="main"
              component={AI}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="dayRoute"
              component={DayRoute}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="Theme"
              component={Theme}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="detail"
              component={Detail}
              options={{headerShown: false}}
            />
            {/* <Stack.Screen
              name="spots"
              component={SpotsDetail}
              options={{title: 'Detail'}}
            /> */}
            <Stack.Screen
              name="Spots"
              component={Spots}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="hotelDetail"
              component={HotelDetail}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="startingPoint"
              component={StartingPoint}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="restaurant"
              component={Restaurant}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="hotel"
              component={Hotel}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="restaurantDetail"
              component={RestaurantDetail}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="plan"
              component={Agenda}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="likes"
              component={Likes}
              // options={{headerShown: false}}
            />
            <Stack.Screen
              name="comments"
              component={Comments}
              // options={{headerShown: false}}
            />
            <Stack.Screen
              name="subscriptions"
              component={Subscriptions}
              // options={{headerShown: false}}
            />
            <Stack.Screen
              name="partnerDetail"
              component={PartnerDetail}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="partnerChat"
              component={PartnerChat}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="socialPost"
              component={Social}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="detail-route"
              component={DetailRoute}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="SocialHome"
              component={SocialHome}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="Settings"
              component={Settings}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="Account"
              component={Account}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="Preferences"
              component={User_Preference}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="Notifications"
              component={Notifications}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="Mailboxes"
              component={Mailboxes}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="Password"
              component={Password}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="OrderPage"
              component={Order_Page}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="TabNavigator"
              component={TabNavigator}
              options={{headerShown: false}}
            />
            {/* 暂时注释掉 TopTabNavigator，后续可以恢复
            <Stack.Screen
              name="TopTabNavigator"
              component={TopTabNavigator}
              options={{headerShown: false}}
            />
            */}
            </Stack.Navigator>
          </ApplicationProvider>
        </NavigationContainer>
      </Provider>
    </SafeAreaProvider>
  </GestureHandlerRootView>
);

const styles = StyleSheet.create({
  plusContainer: {
    position: 'absolute',
    top: -25,
    left: '50%',
    marginLeft: -25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusButton: {
    backgroundColor: '#fff',
    borderRadius: 30,
    padding: 10,
    elevation: 3,
  },
  plusIcon: {
    width: 35,
    height: 35,
  },
  topText: {
    color: 'black',
    fontWeight: '400',
    fontSize: 17,
  },
  icon: {
    marginHorizontal: 10,
  },
});

export default App;
