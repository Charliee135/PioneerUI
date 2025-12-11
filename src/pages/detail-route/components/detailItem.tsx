import {View, Text, Image, TouchableOpacity} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {styles} from '../styles/routeStyle';
import React, {useState} from 'react';
import {RouteInfo, TransportMode} from '../../../api';
import {LocationType} from '../mockData';
import {PhotoStack} from './photoStack';
import {PhotoWallModal} from './photoWallModal';

// 详情列表项组件
export const DetailItem = ({
  item,
  isLast,
  index,
  color,
  imageUrl,
  routes,
}: {
  item: any;
  isLast: boolean;
  index: number;
  color: string;
  imageUrl: any;
  routes?: RouteInfo[];
}): React.ReactElement => {
  const [routeIndex, setRouteIndex] = useState(0);
  const [showPhotoWall, setShowPhotoWall] = useState(false);

  const toggleRoute = () => {
    if (routes && routes.length > 1) {
      setRouteIndex((routeIndex + 1) % routes.length);
    }
  };

  const currentRoute = routes && routes.length > 0 ? routes[routeIndex] : null;

  const getTransportIcon = (mode: TransportMode) => {
    switch (mode) {
      case TransportMode.DRIVING:
        return require('../../../../assets/Icon/Bicycle.png');
      case TransportMode.TRANSIT:
        return require('../../../../assets/Icon/地铁小.png');
      default:
        return require('../../../../assets/Icon/地铁小.png');
    }
  };

  // 1. 渲染 Starting Point (起点/酒店) - 优化版
  const renderStartingPoint = () => (
    <View style={styles.startCardContainer}>
      {/* 左侧颜色条 */}
      {/* <View style={[styles.startColorBar, {backgroundColor: color}]} /> */}

      {/* 图标 */}
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: '#F0F4C3',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Icon name="home" width={24} height={24} fill="#AFB42B" />
      </View>

      <View style={styles.startContent}>
        <Text style={styles.startTitle}>{item.name}</Text>
        <Text style={styles.startSubtitle}>{item.description}</Text>
        {item.departureTime && (
          <View style={styles.startTimeBadge}>
            <Text style={styles.startTimeText}>
              出发时间 {item.departureTime}
            </Text>
          </View>
        )}
      </View>
    </View>
  );

  // 2. 渲染 Dining (餐饮)
  const renderDining = () => (
    <View style={styles.diningCard}>
      {/* <Icon name="shopping-bag" width={24} height={24} fill="#2196F3" /> */}
      <Image
        source={item.image}
        resizeMode="cover"
        style={styles.diningImage}
      />
      <View style={styles.diningContent}>
        <View
          style={{flexDirection: 'row', alignItems: 'center', marginBottom: 4}}>
          <Text style={styles.diningTitle}>{item.name}</Text>
          {/* 必吃榜徽章 */}
          <View
            style={{
              backgroundColor: '#FF6F00',
              paddingHorizontal: 4,
              paddingVertical: 1,
              borderRadius: 2,
              marginLeft: 6,
            }}>
            <Text style={{color: '#fff', fontSize: 8, fontWeight: 'bold'}}>
              必吃
            </Text>
          </View>
        </View>

        {/* 评分和价格行 */}
        <View
          style={{flexDirection: 'row', alignItems: 'center', marginBottom: 4}}>
          <View style={{flexDirection: 'row', marginRight: 4}}>
            {[1, 2, 3, 4, 5].map(star => (
              <Icon
                key={star}
                name="star"
                width={10}
                height={10}
                fill="#FFC107"
              />
            ))}
          </View>
          <Text
            style={{
              fontSize: 11,
              color: '#FFC107',
              fontWeight: 'bold',
              marginRight: 8,
            }}>
            {item.rating || 4.8}
          </Text>
          <Text style={{fontSize: 11, color: '#666'}}>
            ¥{item.price || '88'}/人
          </Text>
        </View>

        {/* 推荐菜 */}
        {item.recommendations && (
          <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
            {item.recommendations.map((dish: string, i: number) => (
              <View
                key={i}
                style={{
                  backgroundColor: '#FFF3E0',
                  paddingHorizontal: 5,
                  paddingVertical: 1,
                  borderRadius: 3,
                  marginRight: 4,
                  marginBottom: 2,
                }}>
                <Text style={{fontSize: 9, color: '#FF9800'}}>{dish}</Text>
              </View>
            ))}
          </View>
        )}

        <Text style={styles.diningDesc} numberOfLines={1}>
          {item.description}
        </Text>
      </View>
    </View>
  );

  // 3. 渲染 Photo Spot (打卡点)
  const renderPhotoSpot = () => (
    <View style={styles.photoCard}>
      <View style={styles.photoInner}>
        {/* 使用新的堆叠相册组件 */}
        <PhotoStack images={item.gallery} defaultImage={imageUrl} />

        <View style={styles.photoContent}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 4,
            }}>
            <Icon
              name="camera-outline"
              width={14}
              height={14}
              //   fill="#0288D1"
              fill="#26C6DA"
              style={{marginRight: 4}}
            />
            <Text style={styles.photoTitle} numberOfLines={1}>
              {item.name}
            </Text>
          </View>

          {/* 展开按钮 */}
          <TouchableOpacity
            onPress={() => setShowPhotoWall(true)}
            style={styles.showPhotoWall}>
            <Icon name="grid-outline" width={14} height={14} fill="#666" />
          </TouchableOpacity>

          <View style={styles.photoTag}>
            <Text style={styles.photoTagText}>最佳机位 📸</Text>
          </View>

          {/* 如果有多张图片,显示提示 */}
          {item.gallery && item.gallery.length > 1 && (
            <Text style={{fontSize: 9, color: '#999', marginTop: 4}}>
              点击图片切换 ({item.gallery.length} 张)
            </Text>
          )}
        </View>
      </View>
    </View>
  );

  // 4. 渲染默认 Attraction (景点)
  const renderAttraction = () => (
    <View style={styles.detailContent}>
      <Image source={imageUrl} resizeMode="cover" style={styles.detailImage} />
      <View style={styles.detailContentContainer}>
        <Text style={styles.detailTitle}>{item.name}</Text>
        <Text style={styles.detailSubtitle}>{item.description}</Text>
        <View style={styles.detailTag}>
          <Text style={styles.detailTagText}>Stop {index + 1}</Text>
        </View>
      </View>
    </View>
  );

  const renderContent = () => {
    switch (item.type) {
      case LocationType.STARTING_POINT:
        return renderStartingPoint();
      case LocationType.DINING:
        return renderDining();
      case LocationType.PHOTO_SPOT:
        return renderPhotoSpot();
      default:
        return renderAttraction();
    }
  };

  // 根据类型调整圆点样式
  const getDotStyle = () => {
    switch (item.type) {
      case LocationType.STARTING_POINT:
        return {
          width: 16,
          height: 16,
          borderRadius: 8,
          backgroundColor: color, // 跟随 trip 颜色
          borderWidth: 3,
          borderColor: 'white', // 白色描边
          shadowColor: color,
          shadowOpacity: 0.5,
          shadowRadius: 4,
          elevation: 4,
        };
      case LocationType.DINING:
        return {backgroundColor: '#FF9800'}; // 橙色点缀
      case LocationType.PHOTO_SPOT:
        return {backgroundColor: '#26C6DA'}; // 青色点缀
      default:
        return {backgroundColor: color};
    }
  };

  const dotStyle = getDotStyle();

  return (
    <View style={styles.detailItemContainer}>
      {/* 左侧时间轴线 */}
      {/* 始终保持宽度为 50，确保圆点对齐 */}
      <View style={[styles.timelineContainer, {width: 50}]}>
        <View style={[styles.timelineDot, dotStyle]} />
        {!isLast && (
          <>
            {currentRoute ? (
              <View style={{flex: 1, alignItems: 'center', width: '100%'}}>
                <View
                  style={[
                    styles.timelineLine,
                    {backgroundColor: '#e0e0e0', flex: 1},
                  ]}
                />
                <TouchableOpacity
                  onPress={toggleRoute}
                  style={{
                    alignItems: 'center',
                    backgroundColor: '#f5f5f5',
                    paddingVertical: 4,
                    paddingHorizontal: 2,
                    borderRadius: 4,
                    marginVertical: 2,
                    width: 46,
                  }}>
                  <Image
                    source={getTransportIcon(currentRoute.mode)}
                    style={{width: 16, height: 16, marginBottom: 2}}
                  />
                  <Text
                    style={{fontSize: 11, color: '#666', textAlign: 'center'}}>
                    {currentRoute.duration}min
                  </Text>
                </TouchableOpacity>
                <View
                  style={[
                    styles.timelineLine,
                    {backgroundColor: '#e0e0e0', flex: 1},
                  ]}
                />
              </View>
            ) : (
              <View
                style={[styles.timelineLine, {backgroundColor: '#e0e0e0'}]}
              />
            )}
          </>
        )}
      </View>
      {renderContent()}

      {/* 照片墙 Modal */}
      <PhotoWallModal
        visible={showPhotoWall}
        onClose={() => setShowPhotoWall(false)}
        images={item.gallery || []}
        title={item.name || ''}
      />
    </View>
  );
};
