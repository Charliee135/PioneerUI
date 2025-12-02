import React, {useCallback, useState, useEffect} from 'react';
import {TouchableOpacity, View, Text, SafeAreaView} from 'react-native';
import {Icon} from '@ui-kitten/components';
import DraggableFlatList from 'react-native-draggable-flatlist';
import {styles} from './detailStyle';
import {useSelector} from 'react-redux';
import {StartingPointRootState} from '../../../store/type/startingPointState';
import {DayRootState} from '../../../store/type/dayState';
import {RouteInfo, getAllRoutes} from '../../../api';
import {Line} from './components/line';
import {TipCard} from './components/tipModal';
import {LocationCard} from './components/locationCard';

/**
 * 景点数据类型
 */
interface LocationItem {
  key: string;
  url: any;
  title: string;
  location: string;
  coordinates?: string; // 经纬度 "经度,纬度"
  routes?: RouteInfo[]; // 到下一个景点的路线信息（最后一个景点为空）
}
``;

export const Detail = ({navigation, route}): React.ReactElement => {
  const [modalVisible, setModalVisible] = useState(false);
  const [startToFirstRoutes, setStartToFirstRoutes] = useState<RouteInfo[]>([]);
  const [isRecalculating, setIsRecalculating] = useState(false);
  const dayNumber = route?.params?.dayNumber || 'Default Day';
  const cardId = route?.params?.cardId;

  // 从 Redux 中获取当前 cardId 对应的起始点信息
  const startingPoint = useSelector((state: StartingPointRootState) =>
    cardId ? state.startingPoint.startingPoints[cardId] : null,
  );

  // 从 Redux 中获取当前 cardId 对应的选择的 day-item
  const selectedDayItems = useSelector((state: DayRootState) =>
    cardId ? state.selectedItems.selectedItems[cardId] || [] : [],
  );

  // 默认坐标数组（北京市区的一些地点）
  // TODO: 后续需要让用户为每个 day-item 选择具体地点
  const defaultCoordinates = [
    '116.397026,39.918058', // 故宫
    '116.395429,39.928253', // 景山公园
    '116.388653,39.925449', // 北海公园
    '116.386859,39.939633', // 什刹海
    '116.407394,39.904211', // 天安门
    '116.413554,39.912289', // 王府井
  ];

  // 根据选择的 day-item 生成 LocationItem 数据
  const generateLocations = useCallback((): LocationItem[] => {
    if (selectedDayItems.length === 0) {
      // 如果没有选择 day-item，返回空数组
      return [];
    }

    return selectedDayItems.map((itemName, index) => ({
      key: `item-${index + 1}`,
      url: require('../../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
      title: itemName, // 使用选择的 day-item 名称作为标题
      location: `${itemName} location`, // 使用主题名称作为位置描述
      coordinates: defaultCoordinates[index] || defaultCoordinates[0], // 使用默认坐标
      routes: [],
    }));
  }, [selectedDayItems]);

  // 初始化 locations
  const [locations, setLocations] = useState<LocationItem[]>(
    generateLocations(),
  );

  // 当 selectedDayItems 变化时，重新生成 locations
  useEffect(() => {
    setLocations(generateLocations());
  }, [generateLocations]);

  // 显示起始点名称，如果没有则显示默认文本
  const startingPointText = startingPoint
    ? startingPoint.name
    : 'Starting point';

  /**
   * 获取所有路线信息
   * 包括：起始点到第一个景点，以及景点之间的路线
   */
  const fetchAllRoutes = useCallback(
    async (locationsList: LocationItem[]) => {
      // 如果没有起始点或景点列表为空，则不获取
      if (!startingPoint || locationsList.length === 0) {
        return locationsList;
      }

      const startLocation = `${startingPoint.location.longitude},${startingPoint.location.latitude}`;
      const cityName = startingPoint.cityname || '北京';

      try {
        // 1. 获取起始点到第一个景点的路线
        if (locationsList[0]?.coordinates) {
          const routes = await getAllRoutes(
            startLocation,
            locationsList[0].coordinates,
            cityName,
          );
          setStartToFirstRoutes(routes);
        }

        // 2. 获取景点之间的路线
        const updatedLocations = [...locationsList];
        for (let i = 0; i < locationsList.length - 1; i++) {
          const current = locationsList[i];
          const next = locationsList[i + 1];

          if (current.coordinates && next.coordinates) {
            const routes = await getAllRoutes(
              current.coordinates,
              next.coordinates,
              cityName,
            );
            updatedLocations[i].routes = routes;
          }
        }

        return updatedLocations;
      } catch (error) {
        console.error('获取路线信息失败:', error);
        return locationsList;
      }
    },
    [startingPoint],
  );

  /**
   * 初始化时获取路线
   */
  useEffect(() => {
    const initRoutes = async () => {
      const updatedLocations = await fetchAllRoutes(locations);
      setLocations(updatedLocations);
    };

    initRoutes();
  }, [startingPoint]); // 只在起始点变化时重新获取

  /**
   * 处理拖动结束事件，重新计算路线
   */
  const handleDragEnd = useCallback(
    async ({data}: {data: LocationItem[]}) => {
      // 先更新顺序
      setLocations(data);

      // 显示重新计算状态
      setIsRecalculating(true);

      // 重新获取所有路线信息
      const updatedLocations = await fetchAllRoutes(data);
      setLocations(updatedLocations);

      // 隐藏重新计算状态
      setIsRecalculating(false);
    },
    [fetchAllRoutes],
  );

  const renderItem = useCallback(
    ({item, drag, isActive, getIndex}) => {
      const index = getIndex();
      const isLastItem = index === locations.length - 1;

      return (
        <View style={{opacity: isActive ? 0.95 : 1}}>
          <LocationCard
            imgUrl={item.url}
            title={item.title}
            location={item.location}
            onPress={() => navigation.navigate('Spots', {title: item.title})}
            onLongPress={drag}
          />
          {/* 到下一个景点的路线（最后一个景点除外）*/}
          {!isLastItem &&
            (item.routes && item.routes.length > 0 ? (
              <Line
                routes={item.routes}
                fromCoords={item.coordinates}
                toCoords={locations[index + 1]?.coordinates}
                toName={locations[index + 1]?.title}
              />
            ) : (
              <Line
                routes={[]}
                fromCoords={item.coordinates}
                toCoords={locations[index + 1]?.coordinates}
                toName={locations[index + 1]?.title}
              />
            ))}
        </View>
      );
    },
    [navigation, locations],
  );

  return (
    <View style={styles.container}>
      <View style={styles.bgImg}>
        <View style={styles.menu}>
          <View style={styles.menuLeft}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Icon
                name="arrow-circle-left"
                width={33}
                height={33}
                fill="white"
                style={{marginLeft: 12}}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setModalVisible(prev => !prev)}
              style={{marginLeft: 30}}>
              <Icon
                name={modalVisible ? 'bulb' : 'bulb-outline'}
                height={33}
                width={33}
                fill="white"
              />
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.bgTitle}>Day {dayNumber}</Text>
      </View>

      <View style={styles.tipAndStartContainer}>
        <View style={styles.startContainer}>
          <View style={styles.startLeft}>
            <Icon
              name="flag"
              width={32}
              height={32}
              fill="#a6a6a6"
              marginLeft={30}
            />
            <Text
              style={{
                fontSize: 18,
                fontWeight: '500',
                marginLeft: 10,
                color: 'black',
              }}>
              {startingPointText}
            </Text>
          </View>
          {/* <Icon
            name="edit-2"
            width={20}
            height={20}
            fill="#a6a6a6"
            marginRight={30}
          /> */}
        </View>
        {/* 路线重新计算提示 */}
        {isRecalculating && (
          <View
            style={{
              backgroundColor: '#e8f4fd',
              paddingHorizontal: 15,
              paddingVertical: 8,
              borderRadius: 20,
              marginTop: 10,
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <Icon name="refresh" width={18} height={18} fill="#1e88e5" />
            <Text
              style={{
                fontSize: 14,
                color: '#1e88e5',
                marginLeft: 8,
              }}>
              正在重新计算路线...
            </Text>
          </View>
        )}
      </View>

      <SafeAreaView style={styles.bottom}>
        {locations.length === 0 ? (
          // 空状态提示
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              paddingHorizontal: 30,
            }}>
            <Icon
              name="calendar-outline"
              width={80}
              height={80}
              fill="#cccccc"
              style={{marginBottom: 20}}
            />
            <Text
              style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: '#666',
                marginBottom: 10,
                textAlign: 'center',
              }}>
              还没有选择 Day Item
            </Text>
            <Text
              style={{
                fontSize: 16,
                color: '#999',
                textAlign: 'center',
                marginBottom: 30,
              }}>
              请返回上一页选择您的出游活动
            </Text>
            <TouchableOpacity
              style={{
                backgroundColor: '#b8dff4',
                paddingHorizontal: 30,
                paddingVertical: 15,
                borderRadius: 25,
              }}
              onPress={() => navigation.goBack()}>
              <Text
                style={{
                  fontSize: 16,
                  color: 'white',
                  fontWeight: 'bold',
                }}>
                返回选择
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          // 正常显示列表
          <DraggableFlatList
            data={locations}
            renderItem={renderItem}
            keyExtractor={item => item.key}
            onDragEnd={handleDragEnd}
            dragItemOverflow={false}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <>
                {/* 引导提示卡片 */}
                <TipCard
                  visible={modalVisible}
                  onClose={() => setModalVisible(false)}
                />
                {/* 从起始点到第一个景点的路线 */}
                <Line
                  routes={startToFirstRoutes}
                  fromCoords={
                    startingPoint
                      ? `${startingPoint.location.longitude},${startingPoint.location.latitude}`
                      : undefined
                  }
                  toCoords={locations[0]?.coordinates}
                  toName={locations[0]?.title}
                />
              </>
            }
          />
        )}
      </SafeAreaView>
    </View>
  );
};
