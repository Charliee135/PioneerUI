import React, {useCallback, useState} from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  Animated,
  Dimensions,
  TouchableWithoutFeedback,
  Image,
  SafeAreaView,
} from 'react-native';
import {Icon, Card, Modal} from '@ui-kitten/components';
import DraggableFlatList from 'react-native-draggable-flatlist';
import {styles} from './styles/detailStyle';
import {DrawerContainer} from '../../../components/Drawer';

const {width} = Dimensions.get('window');

const data = [
  {
    key: 'item-1',
    url: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
    title: 'the Forbidden City',
    location: 'No. 4, Jingshanqian Street, Dongcheng District, Beijing',
    time: 15,
  },
  {
    key: 'item-2',
    url: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
    title: 'the Forbidden City',
    location: 'No. 4, Jingshanqian Street, Dongcheng District, Beijing',
    time: 10,
  },
  {
    key: 'item-3',
    url: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
    title: 'the Forbidden City',
    location: 'No. 4, Jingshanqian Street, Dongcheng District, Beijing',
    time: 20,
  },
  {
    key: 'item-4',
    url: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
    title: 'the Forbidden City',
    location: 'No. 4, Jingshanqian Street, Dongcheng District, Beijing',
    time: 30,
  },
  {
    key: 'item-5',
    url: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
    title: 'the Forbidden City',
    location: 'No. 4, Jingshanqian Street, Dongcheng District, Beijing',
    time: -1,
  },
];

const LocationCard = ({
  imgUrl,
  title,
  location,
  onPress,
  onLongPress,
}): React.ReactElement => {
  return (
    <View style={styles.card}>
      <Card
        style={styles.cardContainer}
        onPress={onPress}
        onLongPress={onLongPress}>
        <View style={styles.cardContent}>
          <Image source={imgUrl} style={styles.showImg} />
          <View style={styles.introduce}>
            <Text style={styles.cardTitle}>{title}</Text>
            <View style={styles.locationContainer}>
              <Text style={styles.locationLabel}>Location: </Text>
              <Text style={styles.locationText} numberOfLines={2}>
                {location}
              </Text>
            </View>
          </View>
        </View>
      </Card>
    </View>
  );
};

const Line = ({time}): React.ReactElement => {
  return (
    <View style={styles.lineContainer}>
      <View style={styles.verticalLine} />
      <View style={styles.iconContainer}>
        <View style={styles.iconBg}>
          <Image
            source={require('../../../assets/Icon/地铁小.png')}
            style={{width: 15, height: 15}}
          />
        </View>
        <Text style={styles.transportTime}>Totalcost: {time} mins</Text>
        <View>
          <Icon
            name="paper-plane"
            width={20}
            height={20}
            marginLeft={145}
            fill="#b8dff4"
          />
        </View>
      </View>
    </View>
  );
};

const TipModal = ({visible, onVisible}): React.ReactElement => {
  return (
    <Modal visible={visible} backdropStyle={styles.backdrop}>
      <View style={styles.tipContainer}>
        <Text style={styles.tip}>Tip</Text>
        <Text style={styles.tipText}>
          You can arrange the itinerary freely by long-pressing and dragging the
          card
        </Text>
        <TouchableOpacity
          style={styles.sureContainer}
          onPress={() => onVisible(false)}>
          <Text style={{fontSize: 18, color: 'black'}}>OK</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export const Detail = ({navigation, route}): React.ReactElement => {
  const [locations, setLocations] = useState(data);
  const [modalVisible, setModalVisible] = useState(false);
  const dayNumber = route?.params?.dayNumber || 'Default Day';

  const renderItem = useCallback(
    ({item, drag, isActive}) => {
      return (
        <View style={{opacity: isActive ? 0.95 : 1}}>
          {/* {item.key === 'item-1' && <Line time={item.time} />} */}
          <LocationCard
            imgUrl={item.url}
            title={item.title}
            location={item.location}
            onPress={() => navigation.navigate('Spots')}
            onLongPress={drag}
          />
          {item.time !== -1 && <Line time={item.time} />}
        </View>
      );
    },
    [navigation],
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
            <TouchableOpacity onPress={() => setModalVisible(true)}>
              <Icon
                name="bulb-outline"
                height={33}
                width={33}
                fill="white"
                marginLeft={30}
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
              width={35}
              height={35}
              // fill="#cccccc"
              marginLeft={30}
            />
            <Text
              style={{
                fontSize: 18,
                fontWeight: '500',
                marginLeft: 10,
                color: 'black',
              }}>
              Sunrise Resort
            </Text>
          </View>
          <Icon
            name="edit-2"
            width={20}
            height={20}
            // fill='#cccccc'
            marginRight={30}
          />
        </View>
      </View>

      <SafeAreaView style={styles.bottom}>
        <DraggableFlatList
          data={locations}
          renderItem={renderItem}
          keyExtractor={item => item.key}
          onDragEnd={({data}) => setLocations(data)}
          dragItemOverflow={false}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={null}
        />
      </SafeAreaView>
      <TipModal visible={modalVisible} onVisible={setModalVisible} />
    </View>
  );
};
