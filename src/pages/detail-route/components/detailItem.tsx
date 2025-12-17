import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {styles} from '../styles/routeStyle';
import React, {useState} from 'react';
import {RouteInfo, TransportMode} from '../../../api';
import {LocationType} from '../mockData';
import {PhotoStack} from './photoStack';
import {PhotoWallModal} from './photoWallModal';
import {NavigationModal} from '../../AI/route-details/components/navigationModal';

// 详情列表项组件
export const DetailItem = ({
  item,
  isLast,
  index,
  color,
  imageUrl,
  navigation,
  routes,
}: {
  item: any;
  isLast: boolean;
  index: number;
  color: string;
  imageUrl: any;
  navigation: any;
  routes?: RouteInfo[];
}): React.ReactElement => {
  const [routeIndex, setRouteIndex] = useState(0);
  const [showPhotoWall, setShowPhotoWall] = useState(false);
  const [showRemark, setShowRemark] = useState(false);
  const [showList, setShowList] = useState(false);
  const [showNavModal, setShowNavModal] = useState(false);

  const toggleRoute = () => {
    if (routes && routes.length > 1) {
      setRouteIndex((routeIndex + 1) % routes.length);
    }
  };

  const handleNavigate = async (appName: string) => {
    // 目的地信息：使用当前 Item 作为导航目的地，起点为当前定位（默认）
    if (!item.coordinate) {
      Alert.alert('提示', '目的地坐标信息缺失');
      return;
    }

    const {latitude: toLat, longitude: toLng} = item.coordinate;
    const toName = item.name;
    let url = '';

    switch (appName) {
      case '高德地图':
        // 高德地图 URL Scheme (不传起点，默认当前位置)
        url = `amapuri://route/plan?sourceApplication=PioneerUI&dlat=${toLat}&dlon=${toLng}&dname=${encodeURIComponent(
          toName || '目的地',
        )}&dev=0&t=0`;
        break;

      case '百度地图':
        // 百度地图 URL Scheme (只传终点)
        url = `baidumap://map/direction?destination=latlng:${toLat},${toLng}|name:${encodeURIComponent(
          toName || '目的地',
        )}&mode=driving&coord_type=gcj02`;
        break;

      case 'Apple 地图':
        // 苹果地图 URL Scheme (只传终点 daddr)
        url = `http://maps.apple.com/?daddr=${toLat},${toLng}&dirflg=d`;
        break;
    }

    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
        setShowNavModal(false);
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

  const renderNavButton = (customStyle?: any, iconColor?: string) => (
    <TouchableOpacity
      onPress={() => setShowNavModal(true)}
      style={[styles.navBtn, customStyle]}>
      <Icon
        name="navigation-2"
        width={16}
        height={16}
        fill={iconColor || color}
      />
    </TouchableOpacity>
  );

  // 1. 渲染 Starting Point (起点/酒店) - 优化版
  const renderStartingPoint = () => (
    <View style={styles.startCardContainer}>
      {renderNavButton(undefined, '#AFB42B')}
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
      {renderNavButton(undefined, '#2196F3')}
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
      {/* 导航 + 展开 */}
      <View
        style={{
          position: 'absolute',
          top: 8,
          right: 8,
          zIndex: 10,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        {/* 导航按钮 */}
        <TouchableOpacity
          onPress={() => setShowNavModal(true)}
          style={{
            padding: 4,
            backgroundColor: 'rgba(255,255,255,0.9)',
            borderRadius: 12,
            shadowColor: '#000',
            shadowOffset: {width: 0, height: 1},
            shadowOpacity: 0.1,
            shadowRadius: 2,
            elevation: 2,
            marginRight: 8, // 与展开按钮的间距
          }}>
          <Icon name="navigation-2" width={16} height={16} fill="#26C6DA" />
        </TouchableOpacity>

        {/* 展开按钮 */}
        <TouchableOpacity
          onPress={() => setShowPhotoWall(true)}
          style={styles.showPhotoWallBtn}>
          <Icon name="grid-outline" width={16} height={16} fill="#666" />
        </TouchableOpacity>
      </View>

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

          <View style={styles.photoTag}>
            <Text style={styles.photoTagText}>最佳机位 📸</Text>
          </View>

          {/* 如果有多张图片,显示提示 */}
          {item.gallery && item.gallery.length > 1 && (
            <Text style={{fontSize: 9, color: '#999', marginTop: 4}}>
              {/* 点击图片切换 ({item.gallery.length} 张) */}
              点击图片切换
            </Text>
          )}
        </View>
      </View>
    </View>
  );

  // 4. 渲染默认 Attraction (景点)
  const renderAttraction = () => {
    // 兼容处理 remarks：支持对象或数组
    const remarksData = item.remarks
      ? Array.isArray(item.remarks)
        ? item.remarks
        : [item.remarks]
      : [];
    const hasRemarks = remarksData.length > 0;

    const hasChecklist =
      item.checklist && item.checklist.items && item.checklist.items.length > 0;

    const isExpanded = showRemark || showList;

    return (
      <TouchableOpacity
        style={{flex: 1}}
        onPress={() => navigation.navigate('Spots', {title: item.name})}>
        <View style={styles.detailContent}>
          {renderNavButton(undefined, '#999')}
          <Image
            source={imageUrl}
            resizeMode="cover"
            style={styles.detailImage}
          />
          <View style={styles.detailContentContainer}>
            <Text style={styles.detailTitle}>{item.name}</Text>
            <Text style={styles.detailSubtitle}>{item.description}</Text>

            {/* 底部行：Tag + Icons */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: 'auto',
              }}>
              <View style={styles.detailTag}>
                <Text style={styles.detailTagText}>Stop {index + 1}</Text>
              </View>

              {/* 操作按钮区 */}
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                {hasRemarks && (
                  <TouchableOpacity
                    onPress={() => setShowRemark(!showRemark)}
                    style={{
                      marginLeft: 12,
                      padding: 4,
                    }}>
                    <Icon
                      name={showRemark ? 'pricetags' : 'pricetags-outline'}
                      width={20}
                      height={20}
                      fill={showRemark ? '#FFB300' : '#999'}
                    />
                  </TouchableOpacity>
                )}
                {hasChecklist && (
                  <TouchableOpacity
                    onPress={() => setShowList(!showList)}
                    style={{
                      marginLeft: 8,
                      padding: 4,
                    }}>
                    <Icon
                      name={showList ? 'list' : 'list-outline'}
                      width={20}
                      height={20}
                      fill={showList ? '#FFB300' : '#999'}
                    />
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        </View>

        {/* 展开的内容区域 - 独立卡片 */}
        {isExpanded && (
          <View style={styles.expandCard}>
            {/* 备注部分 */}
            {showRemark && hasRemarks && (
              <View>
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: 'bold',
                    color: '#5D4037',
                    marginBottom: 8,
                  }}>
                  🏷️ 备注
                </Text>
                {remarksData.map((r: any) => (
                  <View
                    key={r.id}
                    style={{flexDirection: 'row', marginBottom: 6}}>
                    <View
                      style={{
                        width: 4,
                        height: 4,
                        borderRadius: 2,
                        backgroundColor: '#5D4037',
                        marginTop: 7,
                        marginRight: 6,
                      }}
                    />
                    <Text
                      style={{
                        fontSize: 13,
                        color: '#5D4037',
                        lineHeight: 18,
                        flex: 1,
                      }}>
                      {r.text}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* 间距：如果两者都显示，增加间距 */}
            {showRemark && hasRemarks && showList && hasChecklist && (
              <View style={{height: 12}} />
            )}

            {/* 清单部分 */}
            {showList && hasChecklist && (
              <View>
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: 'bold',
                    color: '#5D4037',
                    marginBottom: 6,
                  }}>
                  📝 {item.checklist?.title || '清单'}
                </Text>
                {item.checklist?.items?.map((i: any) => (
                  <View
                    key={i.id}
                    style={{
                      flexDirection: 'row',
                      marginBottom: 4,
                      alignItems: 'center',
                    }}>
                    <View
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: '#FFB300',
                        marginRight: 8,
                      }}
                    />
                    <Text style={{fontSize: 13, color: '#5D4037'}}>
                      {i.value}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* 收起按钮 */}
            <TouchableOpacity
              onPress={() => {
                setShowRemark(false);
                setShowList(false);
              }}
              style={{
                alignItems: 'center',
                marginTop: 8,
                paddingTop: 4,
                borderTopWidth: 1,
                borderTopColor: 'rgba(255, 179, 0, 0.2)',
              }}>
              <Icon
                name="arrow-ios-upward-outline"
                width={18}
                height={18}
                fill="#FFB300"
              />
            </TouchableOpacity>
          </View>
        )}
      </TouchableOpacity>
    );
  };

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

                {/* 交通方式胶囊 - 点击切换路线 */}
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

      {/* 导航 Modal */}
      <NavigationModal
        visible={showNavModal}
        onClose={() => setShowNavModal(false)}
        onSelectApp={handleNavigate}
      />
    </View>
  );
};
