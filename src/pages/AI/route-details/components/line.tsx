import {Icon} from '@ui-kitten/components';
import React, {useState} from 'react';
import {Alert, Linking, View, TouchableOpacity} from 'react-native';
import {RouteInfo, TransportMode} from '../../../../api';
import {styles} from '../detailStyle';
import {Image, Text} from 'react-native';
import {NavigationModal} from './navigationModal';

/**
 * Line 组件 - 显示两个地点之间的路线信息
 * 支持在驾车和公共交通之间切换
 */
export const Line = ({
  routes,
  fromCoords,
  toCoords,
  toName,
}: {
  routes: RouteInfo[];
  fromCoords?: string;
  toCoords?: string;
  toName?: string;
}): React.ReactElement => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showNavigationModal, setShowNavigationModal] = useState(false);

  /**
   * 打开指定的地图 APP 进行导航
   */
  const openMapApp = async (appName: string) => {
    if (!toCoords) {
      Alert.alert('提示', '目的地坐标信息缺失');
      return;
    }

    const [toLng, toLat] = toCoords.split(',');
    let url = '';

    switch (appName) {
      case '高德地图':
        // 高德地图 URL Scheme
        // 如果有起点坐标，使用路线规划；否则只显示终点
        if (fromCoords) {
          const [fromLng, fromLat] = fromCoords.split(',');
          url = `amapuri://route/plan?sid=&slat=${fromLat}&slon=${fromLng}&did=&dlat=${toLat}&dlon=${toLng}&dname=${encodeURIComponent(
            toName || '目的地',
          )}&dev=0&t=0`;
        } else {
          url = `amapuri://viewMap?sourceApplication=PioneerUI&poiname=${encodeURIComponent(
            toName || '目的地',
          )}&lat=${toLat}&lon=${toLng}&dev=0`;
        }
        break;

      case '百度地图':
        // 百度地图 URL Scheme
        if (fromCoords) {
          const [fromLng, fromLat] = fromCoords.split(',');
          url = `baidumap://map/direction?origin=latlng:${fromLat},${fromLng}|name:起点&destination=latlng:${toLat},${toLng}|name:${encodeURIComponent(
            toName || '目的地',
          )}&mode=driving&coord_type=gcj02`;
        } else {
          url = `baidumap://map/marker?location=${toLat},${toLng}&title=${encodeURIComponent(
            toName || '目的地',
          )}&coord_type=gcj02`;
        }
        break;

      case '苹果地图':
        // 苹果地图 URL Scheme
        url = `http://maps.apple.com/?daddr=${toLat},${toLng}&dirflg=d`;
        break;
    }

    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
        setShowNavigationModal(false);
      } else {
        Alert.alert('提示', `未安装${appName}，是否前往安装？`, [
          {text: '取消', style: 'cancel'},
          {
            text: '前往',
            onPress: () => {
              // 打开应用商店
              const storeUrl =
                appName === '高德地图'
                  ? 'https://apps.apple.com/cn/app/id461703208'
                  : appName === '百度地图'
                  ? 'https://apps.apple.com/cn/app/id452186370'
                  : '';
              if (storeUrl) Linking.openURL(storeUrl);
            },
          },
        ]);
      }
    } catch (error) {
      console.error('打开地图失败:', error);
      Alert.alert('错误', '无法打开地图应用');
    }
  };

  // 导航按钮点击事件 - 显示选择弹窗
  const handleNavigation = () => {
    if (!toCoords) {
      Alert.alert('提示', '目的地坐标信息缺失，无法导航');
      return;
    }
    setShowNavigationModal(true);
  };

  // 切换到下一个出行方式
  const handleToggle = () => {
    if (routes.length > 1) {
      setCurrentIndex((currentIndex + 1) % routes.length);
    }
  };

  // 如果没有路线信息，显示默认状态
  if (!routes || routes.length === 0) {
    return (
      <>
        <View style={styles.lineContainer}>
          <View style={styles.verticalLine} />
          <View style={styles.iconContainer}>
            <View style={styles.iconBg}>
              <Image
                source={require('../../../../../assets/Icon/地铁小.png')}
                style={{width: 15, height: 15}}
              />
            </View>
          </View>
        </View>
        {/* 导航应用选择弹窗 */}
        <NavigationModal
          visible={showNavigationModal}
          onClose={() => setShowNavigationModal(false)}
          onSelectApp={openMapApp}
        />
      </>
    );
  }

  const currentRoute = routes[currentIndex];

  // 根据出行方式返回图标
  const getTransportIcon = (mode: TransportMode) => {
    switch (mode) {
      case TransportMode.DRIVING:
        return require('../../../../../assets/Icon/Bicycle.png'); // 使用自行车图标代表驾车
      case TransportMode.TRANSIT:
        return require('../../../../../assets/Icon/地铁小.png');
      default:
        return require('../../../../../assets/Icon/地铁小.png');
    }
  };

  // 根据出行方式返回文本
  const getTransportText = (route: RouteInfo) => {
    const durationText = `${route.duration}分钟`;
    const distanceText = `${(route.distance / 1000).toFixed(1)}km`;

    if (route.mode === TransportMode.TRANSIT && route.cost) {
      return `${durationText} · ${distanceText} · ¥${route.cost.toFixed(1)}`;
    }
    return `${durationText} · ${distanceText}`;
  };

  return (
    <>
      <View style={styles.lineContainer}>
        <View style={styles.verticalLine} />
        <View style={styles.iconContainer}>
          <TouchableOpacity
            onPress={handleToggle}
            activeOpacity={0.7}
            style={{flexDirection: 'row', alignItems: 'center', flex: 1}}>
            <View style={styles.iconBg}>
              <Image
                source={getTransportIcon(currentRoute.mode)}
                style={{width: 15, height: 15}}
              />
            </View>
            <Text style={styles.transportTime}>
              {getTransportText(currentRoute)}
            </Text>
            {routes.length > 1 && (
              <View style={{marginLeft: 10}}>
                <Icon name="swap" width={20} height={20} fill="#8a8a8a" />
              </View>
            )}
          </TouchableOpacity>
          {/* 导航按钮 */}
          <TouchableOpacity
            onPress={handleNavigation}
            activeOpacity={0.7}
            style={{marginLeft: 'auto', marginRight: 30}}>
            <Icon name="paper-plane" width={20} height={20} fill="#b8dff4" />
          </TouchableOpacity>
        </View>
      </View>
      {/* 导航应用选择弹窗 */}
      <NavigationModal
        visible={showNavigationModal}
        onClose={() => setShowNavigationModal(false)}
        onSelectApp={openMapApp}
      />
    </>
  );
};
