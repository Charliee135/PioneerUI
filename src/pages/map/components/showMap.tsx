import React, {useState, useCallback, useMemo, useRef} from 'react';
import {ScrollView, Text, View, Image, TouchableOpacity} from 'react-native';
import BottomSheet, {BottomSheetScrollView} from '@gorhom/bottom-sheet';
import Carousel3D from './Carousel';
import {Avatar, Icon} from '@ui-kitten/components';
import {MapComponent} from './worldMap';
import {styles} from '../styles/showMap';

const StoryCard = ({item}) => {
  return (
    <View style={styles.storyContainer}>
      <Image source={item.img} style={styles.storyImg} />
      <Text numberOfLines={2} style={styles.storyText}>
        {item.title}
      </Text>
    </View>
  );
};

const FootprintItem = ({item, isSelected, onPress}) => (
  <TouchableOpacity onPress={onPress} style={styles.footprintItem}>
    <Image
      source={item.cover}
      style={[
        styles.footprintImage,
        isSelected && styles.footprintImageSelected,
      ]}
    />
    <Text
      style={[
        styles.footprintText,
        isSelected && styles.footprintTextSelected,
      ]}>
      {item.location}
    </Text>
  </TouchableOpacity>
);

export const ShowMap = ({item}): React.ReactElement => {
  const [selectedCountry, setSelectedCountry] = useState<string>('China');
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);

  // BottomSheet ref
  const bottomSheetRef = useRef<BottomSheet>(null);

  // BottomSheet 停靠点：25% 和 70%
  const snapPoints = useMemo(() => ['26%', '70%'], []);

  // 获取中国省份列表
  const chineseProvinces = item.locations
    .filter(location => location.startsWith('China-'))
    .map(location => ({
      id: item.locations.indexOf(location),
      cover: require('../../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
      location: location.split('-')[1],
    }));

  const handleCountrySelect = useCallback((country: string) => {
    setSelectedCountry(country);
    if (country.startsWith('China-')) {
      setSelectedProvince(country.split('-')[1]);
    } else {
      setSelectedProvince(null);
    }
  }, []);

  const renderFootprints = () => {
    let itemsToShow: any[] = [];
    let currentCategory = '';

    if (selectedCountry === 'China' || selectedCountry.startsWith('China-')) {
      itemsToShow = chineseProvinces;
      currentCategory = 'China';
    }

    if (itemsToShow.length === 0) return null;

    return (
      <View style={styles.footprintListContainer}>
        <Text style={styles.footprintTitle}>Exploring {currentCategory}</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingLeft: 3,
            paddingTop: 3,
          }}>
          {itemsToShow.map((footprint, index) => {
            const fullLocationName =
              currentCategory === 'China'
                ? `China-${footprint.location}`
                : footprint.location;
            const isSelected =
              selectedCountry === fullLocationName ||
              (currentCategory === 'China' &&
                selectedProvince === footprint.location);

            return (
              <FootprintItem
                key={index}
                item={footprint}
                isSelected={isSelected}
                onPress={() => handleCountrySelect(fullLocationName)}
              />
            );
          })}
        </ScrollView>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* 1. 全屏地图背景 */}
      <View style={styles.mapFullScreen}>
        <MapComponent
          selectedCountry={selectedCountry}
          locations={item.locations}
        />
        {/* 用户信息悬浮在地图上 */}
        <View style={styles.headerSafeArea}>
          <View style={styles.header}>
            <View style={styles.userInfo}>
              <Avatar source={item.avatar} size="giant" />
              <View style={{marginLeft: 10}}>
                <Text style={styles.userName}>{item.name}</Text>
                <Text style={styles.userBio} numberOfLines={1}>
                  Traveler & Explorer
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* 2. BottomSheet */}
      <BottomSheet
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        backgroundStyle={styles.bottomSheetBackground}
        handleIndicatorStyle={styles.bottomSheetHandle}
        enablePanDownToClose={false}>
        <BottomSheetScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* 足迹列表 */}
          {renderFootprints()}

          {/* 主要内容卡片 */}
          <View style={styles.mainContent}>
            <View style={styles.sectionHeader}>
              <Text style={styles.countryTitle}>
                {selectedCountry.replace('China-', '')}
              </Text>
              <View style={styles.locationBadge}>
                <Icon name="pin" width={14} height={14} fill="#FFD700" />
                <Text style={styles.locationText}>Visited</Text>
              </View>
            </View>

            <Text style={styles.introText} numberOfLines={6}>
              {item.about}
            </Text>

            <View style={[styles.section, {height: 250, width: '100%'}]}>
              <Text style={styles.sectionTitle}>Memories</Text>
              <Carousel3D photos={item.imgData} />
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Stories</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {item.storyItem.map((story, index) => (
                  <View key={index}>
                    <StoryCard item={story} />
                  </View>
                ))}
              </ScrollView>
            </View>

            <View style={{height: 100}} />
          </View>
        </BottomSheetScrollView>
      </BottomSheet>
    </View>
  );
};
