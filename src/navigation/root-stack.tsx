import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AI from '../pages/AI/main';
import {DayRoute} from '../pages/AI/day-routes/day-route';
import {Theme} from '../pages/AI/theme';
import {Detail} from '../pages/AI/route-details/detail';
import {Hotel} from '../pages/hotel/hotel';
import {Social} from '../pages/social/components/socialPost';
import {HotelDetail} from '../pages/hotel/hotelDetail';
import {StartingPoint} from '../pages/AI/day-routes/components/starting-point';
import {Restaurant} from '../pages/restaurant/restaurant';
import {RestaurantDetail} from '../pages/restaurant/restaurant-detail';
import {Agenda} from '../pages/AI/self-plan/agenda';
import {Likes} from '../pages/social/backstage/likes';
import {Comments} from '../pages/social/backstage/comments';
import {Subscriptions} from '../pages/social/backstage/subscription';
import {PartnerDetail} from '../pages/social/partnerDetail/partnerDetail';
import {PartnerChat} from '../pages/social/partnerChat/partnerChat';
import {Spots} from '../pages/AI/spots';
import {DetailRoute} from '../pages/detail-route/routes';
import {SocialHome} from '../pages/social/searchPage';
import {
  Account,
  Mailboxes,
  Notifications,
  Password,
  Settings,
  User_Preference,
} from '../pages/settings';
import {Order_Page} from '../pages/settings/orders/orderPage';
import {TabNavigator} from './tab-navigator';

const Stack = createNativeStackNavigator();

export const RootStackNavigator = (): React.ReactElement => {
  return (
    // 根栈只负责全局页面切换，底部栏相关逻辑全部收敛到 TabNavigator。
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
      <Stack.Screen name="likes" component={Likes} />
      <Stack.Screen name="comments" component={Comments} />
      <Stack.Screen name="subscriptions" component={Subscriptions} />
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
    </Stack.Navigator>
  );
};
