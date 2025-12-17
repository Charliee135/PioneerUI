import React, {useState, useRef, useEffect, useMemo, useCallback} from 'react';
import {View, Text, TouchableOpacity, ScrollView, Animated} from 'react-native';
import MapView, {Marker, Polyline, PROVIDER_DEFAULT} from 'react-native-maps';
import {Icon} from '@ui-kitten/components';
import BottomSheet, {BottomSheetFlatList} from '@gorhom/bottom-sheet';
import {styles, SNAP_INTERVAL} from './styles/routeStyle';
import {DetailItem} from './components/detailItem';
import {CommunityCard} from './components/communityCard';
import {ScrollCard} from './components/scrollCard';
import {getAllRoutes} from '../../api';
import {MOCK_TRIPS, Trip} from './mockData';

export const DetailRoute = ({navigation}): React.ReactElement => {
  const mapRef = useRef<MapView>(null);
  const scrollViewRef = useRef<ScrollView>(null);
  const bottomSheetRef = useRef<BottomSheet>(null);
  const isFirstRender = useRef(true);
  const [selectedDay, setSelectedDay] = useState(1);
  const [trips, setTrips] = useState<Trip[]>(MOCK_TRIPS);
  const [showCommunityCard, setShowCommunityCard] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(false);
  const [bannerData, setBannerData] = useState({temp: '', tips: ''});
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // BottomSheet 的档位：初始显示 15%，展开显示 50% 和 90%
  const snapPoints = useMemo(() => ['15%', '50%', '90%'], []);

  const showWeatherBanner = weather => {
    setBannerData(weather);
    setBannerVisible(true);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();

    setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setBannerVisible(false));
    }, 5000);
  };

  // 获取当前选中天数的行程路线
  useEffect(() => {
    const fetchRoutes = async () => {
      const tripIndex = trips.findIndex(t => t.day === selectedDay);
      if (tripIndex === -1) return;

      const trip = trips[tripIndex];
      const updatedLocations = [...trip.locations];
      let hasUpdates = false;

      // 遍历地点，获取相邻地点之间的路线
      for (let i = 0; i < trip.locations.length - 1; i++) {
        // 如果已经有路线信息，且不为空，则跳过
        if (
          updatedLocations[i].routes &&
          updatedLocations[i].routes!.length > 0
        ) {
          continue;
        }

        const current = trip.locations[i];
        const next = trip.locations[i + 1];

        const startLoc = `${current.coordinate.longitude},${current.coordinate.latitude}`;
        const endLoc = `${next.coordinate.longitude},${next.coordinate.latitude}`;

        try {
          // 获取路线，这里传入 '北京' 作为城市
          const routes = await getAllRoutes(startLoc, endLoc, '北京');
          if (routes && routes.length > 0) {
            updatedLocations[i] = {...updatedLocations[i], routes};
            hasUpdates = true;
          }
        } catch (error) {
          console.error('Fetch routes error:', error);
        }
      }

      if (hasUpdates) {
        const newTrips = [...trips];
        newTrips[tripIndex] = {...trip, locations: updatedLocations};
        setTrips(newTrips);
      }
    };

    fetchRoutes();
  }, [selectedDay]);

  // 根据选中的天数，移动地图视角并滚动底部列表
  useEffect(() => {
    const trip = trips.find(t => t.day === selectedDay);

    // 1. 移动地图视角
    if (trip && trip.locations.length > 0 && mapRef.current) {
      mapRef.current.fitToCoordinates(
        trip.locations.map(l => l.coordinate),
        {
          edgePadding: {top: 100, right: 50, bottom: 350, left: 50},
          animated: true,
        },
      );
    }

    // 2. 滚动底部列表到对应位置
    if (scrollViewRef.current) {
      const targetX = (selectedDay - 1) * SNAP_INTERVAL;
      scrollViewRef.current.scrollTo({x: targetX, animated: true});
    }

    // 3. 底部抽屉弹跳提示动画
    if (isFirstRender.current) {
      isFirstRender.current = false;
    } else {
      // 先跳到一个稍高的位置 (20%)，然后回落到初始档位 (index 0)
      bottomSheetRef.current?.snapToPosition('20%');
      setTimeout(() => {
        bottomSheetRef.current?.snapToIndex(0);
      }, 350);
    }
  }, [selectedDay]); // 注意：这里不要依赖 trips，否则会循环调用

  const handleDayPress = (day: number) => {
    setSelectedDay(day);
  };

  const currentTrip = trips.find(t => t.day === selectedDay);

  const renderCommunityCard = () => {
    if (!showCommunityCard) return null;
    return <CommunityCard setShowCommunityCard={setShowCommunityCard} />;
  };

  const renderWeatherBanner = () => {
    if (!bannerVisible) return null;
    return (
      <Animated.View
        style={[
          styles.weatherBanner,
          {
            opacity: fadeAnim,
            transform: [
              {
                translateY: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-50, 0],
                }),
              },
            ],
          },
        ]}>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerText}>
            {bannerData.temp}，{bannerData.tips}
          </Text>
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      {renderWeatherBanner()}
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_DEFAULT}
        initialRegion={{
          latitude: 39.918058,
          longitude: 116.397026,
          latitudeDelta: 0.1,
          longitudeDelta: 0.1,
        }}>
        {/* 渲染所有路线 */}
        {trips.map(trip => {
          const isSelected = trip.day === selectedDay;
          return (
            <React.Fragment key={trip.day}>
              <Polyline
                coordinates={trip.locations.map(l => l.coordinate)}
                strokeColor={isSelected ? trip.color : `${trip.color}95`}
                strokeWidth={isSelected ? 6 : 4}
                zIndex={isSelected ? 10 : 1}
                tappable={true}
                onPress={() => handleDayPress(trip.day)}
              />

              {isSelected &&
                trip.locations.map((loc, index) => (
                  <Marker
                    key={loc.id}
                    coordinate={loc.coordinate}
                    title={loc.name}
                    description={`Day ${trip.day} - Stop ${index + 1}`}>
                    <View
                      style={[
                        styles.markerContainer,
                        {backgroundColor: trip.color},
                      ]}>
                      <Text style={styles.markerText}>{index + 1}</Text>
                    </View>
                  </Marker>
                ))}
            </React.Fragment>
          );
        })}
      </MapView>

      {/* 顶部返回按钮 */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-back" width={24} height={24} fill="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Beijing Trip</Text>
      </View>

      {/* 右侧悬浮按钮 */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => setShowCommunityCard(!showCommunityCard)}>
        <Icon
          name="message-circle-outline"
          width={24}
          height={24}
          fill="#4A90E2"
        />
      </TouchableOpacity>

      {/* 社区卡片 */}
      {renderCommunityCard()}

      {/* 底部行程天数列表 (位置调整为 bottom: 165) */}
      <View style={[styles.drawerContainer, {bottom: 165}]}>
        <ScrollCard
          scrollViewRef={scrollViewRef}
          selectedDay={selectedDay}
          handleDayPress={handleDayPress}
          showWeatherBanner={showWeatherBanner}
          MOCK_TRIPS={trips}
        />
      </View>

      {/* Bottom Sheet 组件 */}
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 999,
        }}
        pointerEvents="box-none">
        <BottomSheet
          ref={bottomSheetRef}
          index={0}
          snapPoints={snapPoints}
          enablePanDownToClose={false}
          backgroundStyle={{
            backgroundColor: '#fff',
            borderRadius: 24,
            shadowColor: '#000',
            shadowOpacity: 0.1,
            shadowRadius: 10,
            elevation: 10,
          }}>
          <View style={styles.contentContainer}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>
                {currentTrip?.title || 'Itinerary'}
              </Text>
            </View>

            <BottomSheetFlatList
              data={currentTrip?.locations || []}
              keyExtractor={item => item.id}
              renderItem={({item, index}) => (
                <DetailItem
                  item={item}
                  navigation={navigation}
                  index={index}
                  isLast={index === (currentTrip?.locations.length || 0) - 1}
                  color={currentTrip?.color || '#000'}
                  imageUrl={item.image || ''}
                  routes={item.routes}
                />
              )}
              contentContainerStyle={styles.listContent}
            />
          </View>
        </BottomSheet>
      </View>
    </View>
  );
};
