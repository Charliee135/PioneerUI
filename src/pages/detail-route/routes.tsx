import React, {useState, useRef, useEffect, useMemo} from 'react';
import {View, Text, TouchableOpacity, ScrollView, Animated} from 'react-native';
import MapView, {Marker, Polyline, PROVIDER_DEFAULT} from 'react-native-maps';
import {Icon} from '@ui-kitten/components';
import BottomSheet, {BottomSheetFlatList} from '@gorhom/bottom-sheet';
import {styles, SNAP_INTERVAL} from './styles/routeStyle';
import {DetailItem} from './components/detailItem';
import {CommunityCard} from './components/communityCard';
import {ScrollCard} from './components/scrollCard';

// 巴黎行程 Mock 数据
const MOCK_TRIPS = [
  {
    day: 1,
    date: '10/24',
    title: 'Paris Art Tour',
    color: '#4A90E2', // 蓝色
    weather: {
      temp: '14℃~20℃',
      tips: '微风不燥，适合逛博物馆 🎨',
      icon: 'sun-outline',
    },
    locations: [
      {
        id: '1-1',
        name: 'Louvre Museum',
        coordinate: {latitude: 48.8606, longitude: 2.3376},
        description: "World's largest art museum",
      },
      {
        id: '1-2',
        name: 'Tuileries Garden',
        coordinate: {latitude: 48.8635, longitude: 2.3275},
        description:
          'Public garden between the Louvre and Place de la Concorde',
      },
      {
        id: '1-3',
        name: 'Orsay Museum',
        coordinate: {latitude: 48.8599, longitude: 2.3265},
        description:
          'Museum mainly holding French art dating from 1848 to 1914',
      },
    ],
  },
  {
    day: 2,
    date: '10/25',
    title: 'City Landmarks',
    color: '#E74C3C', // 红色
    weather: {
      temp: '12℃~18℃',
      tips: '有小雨，记得带伞哦 ☔️',
      icon: 'umbrella-outline',
    },
    locations: [
      {
        id: '2-1',
        name: 'Eiffel Tower',
        coordinate: {latitude: 48.8584, longitude: 2.2945},
        description: 'Wrought-iron lattice tower on the Champ de Mars',
      },
      {
        id: '2-2',
        name: 'Arc de Triomphe',
        coordinate: {latitude: 48.8738, longitude: 2.295},
        description: 'One of the most famous monuments in Paris',
      },
      {
        id: '2-3',
        name: 'Champs-Élysées',
        coordinate: {latitude: 48.8698, longitude: 2.3075},
        description: 'Avenue known for its theatres, cafés, and luxury shops',
      },
    ],
  },
  {
    day: 3,
    date: '10/26',
    title: 'Historic Walk',
    color: '#F1C40F', // 黄色
    weather: {
      temp: '10℃~16℃',
      tips: '多云转晴，记得穿件外套 🧥',
      icon: 'sun-outline',
    },
    locations: [
      {
        id: '3-1',
        name: 'Notre-Dame',
        coordinate: {latitude: 48.8529, longitude: 2.35},
        description: 'Medieval Catholic cathedral on the Île de la Cité',
      },
      {
        id: '3-2',
        name: 'Sainte-Chapelle',
        coordinate: {latitude: 48.8554, longitude: 2.345},
        description: 'Royal chapel in the Gothic style',
      },
      {
        id: '3-3',
        name: 'Pantheon',
        coordinate: {latitude: 48.8462, longitude: 2.3464},
        description:
          'A mausoleum containing the remains of distinguished French citizens',
      },
    ],
  },
];

export const DetailRoute = ({navigation}): React.ReactElement => {
  const mapRef = useRef<MapView>(null);
  const scrollViewRef = useRef<ScrollView>(null);
  const bottomSheetRef = useRef<BottomSheet>(null);
  const isFirstRender = useRef(true);
  const [selectedDay, setSelectedDay] = useState(1);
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

  // 根据选中的天数，移动地图视角并滚动底部列表
  useEffect(() => {
    const trip = MOCK_TRIPS.find(t => t.day === selectedDay);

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
  }, [selectedDay]);

  const handleDayPress = (day: number) => {
    setSelectedDay(day);
  };

  const currentTrip = MOCK_TRIPS.find(t => t.day === selectedDay);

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
          latitude: 48.8566,
          longitude: 2.3522,
          latitudeDelta: 0.1,
          longitudeDelta: 0.1,
        }}>
        {/* 渲染所有路线 */}
        {MOCK_TRIPS.map(trip => {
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
        <Text style={styles.headerTitle}>Paris Trip</Text>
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
          MOCK_TRIPS={MOCK_TRIPS}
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
                  index={index}
                  isLast={index === (currentTrip?.locations.length || 0) - 1}
                  color={currentTrip?.color || '#000'}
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
