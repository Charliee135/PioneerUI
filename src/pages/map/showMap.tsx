import React, {useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  Text,
  View,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import {styles} from './styles/showMapStyle';
import LinearGradient from 'react-native-linear-gradient';
import Carousel3D from './Carousel';
import {Avatar, Icon} from '@ui-kitten/components';
import {ContinentMap, continentMapping} from './flowMenu';
import {MapComponent, worldViewBoxes, provinceViewBoxes} from './worldMap';

const {width, height} = Dimensions.get('window');

interface SideCardItem {
  id: number;
  cover: any;
  location: string;
}

interface SideCardProps {
  item: SideCardItem;
  isSelected: boolean;
  onPress: () => void;
}

const groupLocationsByContinent = (locations: string[]) => {
  const nonChineseLocations = locations.filter(
    location => !location.startsWith('China-'),
  );

  // 按大洲分组
  const groupedLocations = nonChineseLocations.reduce((acc, location) => {
    const continent = continentMapping[location];
    if (continent) {
      if (!acc[continent]) {
        acc[continent] = [];
      }
      acc[continent].push({
        id: locations.indexOf(location),
        cover: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
        location: location,
      });
    }
    return acc;
  }, {} as Record<string, any[]>);

  return groupedLocations;
};

const SideCard: React.FC<SideCardProps> = ({item, isSelected, onPress}) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <Image
        source={item.cover}
        style={[
          styles.cover,
          isSelected ? styles.selectedImage : styles.defaultImage,
          isSelected && styles.clickedBorder,
        ]}
      />
    </TouchableOpacity>
  );
};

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

export const ShowMap = ({item}): React.ReactElement => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [viewBox, setViewBox] = useState(
    `300 -50 ${width * 0.3} ${height * 0.75}`,
  );
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);
  const [mapSelectedCountry, setMapSelectedCountry] = useState('China');
  const defaultWorldViewBox = `300 -50 ${width * 0.3} ${height * 0.75}`;

  // Get Chinese provinces from locations
  const chineseProvinces = item.locations
    .filter(location => location.startsWith('China-'))
    .map(location => ({
      id: item.locations.indexOf(location),
      cover: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
      location: location.split('-')[1],
    }));

  const groupedLocations = groupLocationsByContinent(item.locations);

  const handleCountrySelect = (country: string) => {
    setSelectedCountry(country);
    setMapSelectedCountry(country);
    setSelectedProvince(null); // 清除省份选择

    if (country === 'China') {
      setViewBox('0 0 780 580');
    } else if (Object.keys(continentMapping).includes(country)) {
      const continent = continentMapping[country];
      setViewBox(worldViewBoxes[continent] || defaultWorldViewBox);
    }
  };

  const handleCardPress = (
    index: number,
    type: 'province' | 'country',
    location: string,
  ) => {
    if (type === 'province') {
      const province = chineseProvinces[index]?.location;
      if (province === selectedProvince) {
        // 如果点击已选中的省份，取消选中
        setSelectedProvince(null);
        setMapSelectedCountry('China');
        setViewBox('0 0 780 580');
      } else {
        // 选中新的省份
        setSelectedProvince(province);
        setMapSelectedCountry(`China-${province}`);
        setViewBox(provinceViewBoxes[province] || '0 0 780 580');
      }
    } else {
      if (location === selectedCountry) {
        setSelectedIndex(null);
        setSelectedCountry('China');
        setMapSelectedCountry('China');
        setViewBox('0 0 780 580');
      } else {
        setSelectedIndex(index);
        handleCountrySelect(location);
      }
    }
  };

  return (
    <SafeAreaView>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <View style={styles.mapContainer}>
            <View style={styles.avatar}>
              <View>
                <Avatar
                  source={item.avatar}
                  size="giant"
                  style={{marginLeft: 12}}
                />
              </View>
              <View style={{flexDirection: 'row'}}>
                <Icon
                  name="share-outline"
                  width={33}
                  height={33}
                  fill="white"
                  style={{marginRight: 30}}
                />
                <Icon
                  name="more-horizontal"
                  width={33}
                  height={33}
                  fill="white"
                  style={{marginRight: 12}}
                />
              </View>
            </View>
            <MapComponent
              selectedCountry={mapSelectedCountry}
              viewBox={viewBox}
              locations={item.locations}
            />
            <View style={styles.buttonContainer}>
              <ContinentMap
                locations={item.locations}
                onSelectCountry={handleCountrySelect}
              />
            </View>
            <View style={styles.coverContainer}>
              {selectedCountry === 'China'
                ? chineseProvinces.map((item, index) => (
                    <SideCard
                      key={index}
                      item={item}
                      isSelected={item.location === selectedProvince}
                      onPress={() =>
                        handleCardPress(index, 'province', item.location)
                      }
                    />
                  ))
                : Object.entries(groupedLocations).map(
                    ([continent, countries]) => {
                      if (continentMapping[selectedCountry] === continent) {
                        return countries.map((item, index) => (
                          <SideCard
                            key={index}
                            item={item}
                            isSelected={item.location === selectedCountry}
                            onPress={() =>
                              handleCardPress(index, 'country', item.location)
                            }
                          />
                        ));
                      }
                      return null;
                    },
                  )}
            </View>
            <LinearGradient
              colors={['transparent', '#405A8A']}
              style={styles.blurOverlay}
            />
          </View>
          <LinearGradient
            colors={['#405A8A', '#2A3650']}
            style={styles.content}>
            <View style={styles.contentContainer}>
              <Text style={styles.country}>{selectedCountry}</Text>
              <View style={styles.wrapper}>
                <Text style={styles.title}>About</Text>
                <Text style={styles.introText} numberOfLines={15}>
                  {item.about}
                </Text>
              </View>
              <View style={styles.wrapper}>
                <Text style={styles.title}>Memories</Text>
                <Carousel3D photos={item.imgData} />
              </View>
              <View style={styles.wrapper}>
                <Text style={styles.title}>Stories</Text>
                <View style={styles.flatList}>
                  {item.storyItem.slice(0, 3).map((item, index) => {
                    return <StoryCard item={item} key={index} />;
                  })}
                </View>
              </View>
            </View>
          </LinearGradient>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
