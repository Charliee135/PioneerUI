import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {styles} from './styles/routeStyle';
import {Icon} from '@ui-kitten/components';
// import {MapView, Polyline, Marker} from 'react-native-amap3d';

const DAY_1_SPOTS = [
  {
    id: 1,
    name: '故宫',
    coordinate: {
      latitude: 39.916345,
      longitude: 116.397155,
    },
    description: '中国明清两代的皇家宫殿',
  },
  {
    id: 2,
    name: '颐和园',
    coordinate: {
      latitude: 39.999932,
      longitude: 116.275686,
    },
    description: '清代皇家园林',
  },
  {
    id: 3,
    name: '圆明园',
    coordinate: {
      latitude: 40.008075,
      longitude: 116.298368,
    },
    description: '清代皇家园林，被誉为"万园之园"',
  },
];

export const DetailRoute = ({navigation}): React.ReactElement => {
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f0f0'}}>
        <Text>地图模块正在重构中...</Text>
    </View>
    /*
    <MapView
      style={{flex: 1}}
      initialCameraPosition={{
        target: {
          latitude: 39.91095,
          longitude: 116.37296,
        },
        zoom: 8,
      }}>
      <Marker
        position={{
          latitude: 39.91095,
          longitude: 116.37296,
        }}
        description="首都"
      />
    </MapView>
    */
    // <View>
    //   <Text>111</Text>
    //   <Text>What can i say</Text>
    // </View>
  );
};
