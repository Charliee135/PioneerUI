import React, {useState} from 'react';
import {
  ScrollView,
  Text,
  View,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Carousel3D from './Carousel';
import {Avatar, Icon} from '@ui-kitten/components';
// import {ContinentMap, continentMapping} from './flowMenu';
import {MapComponent} from './worldMap';
import {styles} from '../styles/showMap';

const {height} = Dimensions.get('window');

interface SideCardItem {
  id: number;
  cover: any;
  location: string;
}

// const groupLocationsByContinent = (locations: string[]) => {
//   const nonChineseLocations = locations.filter(
//     location => !location.startsWith('China-'),
//   );

//   // 按大洲分组
//   const groupedLocations = nonChineseLocations.reduce((acc, location) => {
//     const continent = continentMapping[location];
//     if (continent) {
//       if (!acc[continent]) {
//         acc[continent] = [];
//       }
//       acc[continent].push({
//         id: locations.indexOf(location),
//         cover: require('../../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
//         location: location,
//       });
//     }
//     return acc;
//   }, {} as Record<string, any[]>);
//   return groupedLocations;
// };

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
  const [selectedCountry, setSelectedCountry] = useState<string>('China'); // 默认为 China
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);

  // Get Chinese provinces from locations
  const chineseProvinces = item.locations
    .filter(location => location.startsWith('China-'))
    .map(location => ({
      id: item.locations.indexOf(location),
      cover: require('../../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
      location: location.split('-')[1],
    }));

  // const groupedLocations = groupLocationsByContinent(item.locations);

  const handleCountrySelect = (country: string) => {
    // 如果是 'China-xxx'，我们将其视为选中了 China，并可以进一步选中省份
    // 但为了地图高亮，我们可能需要传递具体的 'China-xxx' 给地图组件
    setSelectedCountry(country);

    if (country.startsWith('China-')) {
      setSelectedProvince(country.split('-')[1]);
    } else {
      setSelectedProvince(null);
    }
  };

  const renderFootprints = () => {
    // 当前如果选中的是 China (或者 China-xxx)，显示所有去过的中国省份
    // 如果选中了其他大洲的国家，显示该大洲的所有去过国家
    // 或者：显示所有去过的地方（按大洲分类有点复杂，为了简化UI，我们可以列出当前选中区域的同级列表）

    let itemsToShow: any[] = [];
    let currentCategory = '';

    if (selectedCountry === 'China' || selectedCountry.startsWith('China-')) {
      itemsToShow = chineseProvinces;
      currentCategory = 'China';
    } else {
      // const continent = continentMapping[selectedCountry];
      // if (continent && groupedLocations[continent]) {
      //   itemsToShow = groupedLocations[continent];
      //   currentCategory = continent;
      // }
    }

    if (itemsToShow.length === 0) return null;

    return (
      <View style={styles.footprintListContainer}>
        <Text style={styles.footprintTitle}>Exploring {currentCategory}</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{paddingRight: 20}}>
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

  const renderItem = ({item}) => {
    return <StoryCard item={item} />;
  };

  return (
    <View style={styles.container}>
      {/* 1. 全屏地图背景 */}
      <View style={styles.mapBackground} pointerEvents="box-none">
        <MapComponent
          selectedCountry={selectedCountry}
          locations={item.locations}
        />
        {/* 渐变遮罩，让底部内容清晰 */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)', '#1a1a1a']}
          style={styles.mapGradient}
          pointerEvents="none"
        />
      </View>

      {/* 2. 顶部用户信息栏 */}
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
          {/* <View style={styles.headerActions}>
            <ContinentMap
              locations={item.locations}
              onSelectCountry={handleCountrySelect}
            />
          </View> */}
        </View>
      </View>

      {/* 3. 底部可滚动内容区域 */}
      <ScrollView
        // style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        pointerEvents="box-none">
        {/* 留出地图显示空间 */}
        <View style={{height: height * 0.35}} pointerEvents="none" />

        <View pointerEvents="auto">
          {/* 4. 足迹列表 */}
          {renderFootprints()}

          {/* 5. 主要内容卡片 */}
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
                  <View key={index}>{renderItem({item: story})}</View>
                ))}
              </ScrollView>
            </View>

            <View style={{height: 100}} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
