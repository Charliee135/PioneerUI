import React, {useState, useRef, useCallback} from 'react';
import {View, FlatList, Dimensions, TouchableOpacity} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {ShowMap} from './components/showMap';
import {styles} from './styles/index';

const {width} = Dimensions.get('window');
// height 不再需要在此文件中使用，已移至 styles/index.tsx
interface StoryItem {
  id: number;
  img: any;
  title: string;
}

interface User {
  id: string;
  name: string;
  avatar: string;
  locations: string[];
  imgData: string[];
  storyItem: StoryItem[];
  about: string;
}

const users: User[] = [
  {
    id: '1',
    name: 'User 1',
    avatar: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
    locations: [
      'China-Zhejiang',
      'China-Shanghai',
      'China-NeiMenggu',
      'America',
      'Australia',
      'Japan',
      'Germany',
      'Namibia',
      'Mexico',
      'English',
    ],
    imgData: [
      require('../../../assets/Image/BgImg/WechatIMG3598.jpeg'),
      'https://scpic.chinaz.net/files/pic/pic9/201906/hpic1095.jpg',
      require('../../../assets/Image/BgImg/WechatIMG3598.jpeg'),
      'https://scpic.chinaz.net/files/pic/pic9/201906/hpic1095.jpg',
    ],
    storyItem: [
      {
        id: 1,
        img: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
        title: 'My data in Beijing',
      },
      {
        id: 2,
        img: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
        title: 'My data in Beijing',
      },
      {
        id: 3,
        img: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
        title: 'My data in Beijing',
      },
      {
        id: 4,
        img: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
        title: 'My data in Beijing',
      },
    ],
    about:
      "Consisting of more than 9,000 rooms and spread over 250 acres,this huge palace complex was built in the 15th century andlater extensively renovated and restored during the Qing Dynasty in the 18th century. This palace complex is a magnificent example of traditional Chinese architecture and serves as a symbol of China's rich history and cultural heritage. Visitors from around the world come to marvel at the grandeur of the Forbidden City, exploring its vast courtyards, halls, and gardens, each with its own unique character and story to tell. The Forbidden City remains a must-see attraction for anyone interested in China's history and culture.",
  },
  {
    id: '2',
    name: 'User 2',
    avatar: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
    locations: ['China-Beijing', 'China-Shanghai', 'USA'],
    imgData: [
      require('../../../assets/Image/BgImg/WechatIMG3598.jpeg'),
      'https://scpic.chinaz.net/files/pic/pic9/201906/hpic1095.jpg',
      require('../../../assets/Image/BgImg/WechatIMG3598.jpeg'),
      'https://scpic.chinaz.net/files/pic/pic9/201906/hpic1095.jpg',
    ],
    storyItem: [
      {
        id: 1,
        img: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
        title: 'My data in Beijing',
      },
      {
        id: 2,
        img: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
        title: 'My data in Beijing',
      },
      {
        id: 3,
        img: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
        title: 'My data in Beijing',
      },
      {
        id: 4,
        img: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
        title: 'My data in Beijing',
      },
    ],
    about:
      "Consisting of more than 9,000 rooms and spread over 250 acres,this huge palace complex was built in the 15th century andlater extensively renovated and restored during the Qing Dynasty in the 18th century. This palace complex is a magnificent example of traditional Chinese architecture and serves as a symbol of China's rich history and cultural heritage. Visitors from around the world come to marvel at the grandeur of the Forbidden City, exploring its vast courtyards, halls, and gardens, each with its own unique character and story to tell. The Forbidden City remains a must-see attraction for anyone interested in China's history and culture.",
  },
  {
    id: '3',
    name: 'User 3',
    avatar: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
    locations: ['China-Guangzhou', 'Japan', 'Korea'],
    imgData: [
      require('../../../assets/Image/BgImg/WechatIMG3598.jpeg'),
      'https://scpic.chinaz.net/files/pic/pic9/201906/hpic1095.jpg',
      require('../../../assets/Image/BgImg/WechatIMG3598.jpeg'),
      'https://scpic.chinaz.net/files/pic/pic9/201906/hpic1095.jpg',
    ],
    storyItem: [
      {
        id: 1,
        img: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
        title: 'My data in Beijing',
      },
      {
        id: 2,
        img: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
        title: 'My data in Beijing',
      },
      {
        id: 3,
        img: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
        title: 'My data in Beijing',
      },
      {
        id: 4,
        img: require('../../../assets/Image/BgImg/OIP.IYnfSjocatqQMVwJ1yblCwHaNK.jpeg'),
        title: 'My data in Beijing',
      },
    ],
    about:
      "Consisting of more than 9,000 rooms and spread over 250 acres,this huge palace complex was built in the 15th century andlater extensively renovated and restored during the Qing Dynasty in the 18th century. This palace complex is a magnificent example of traditional Chinese architecture and serves as a symbol of China's rich history and cultural heritage. Visitors from around the world come to marvel at the grandeur of the Forbidden City, exploring its vast courtyards, halls, and gardens, each with its own unique character and story to tell. The Forbidden City remains a must-see attraction for anyone interested in China's history and culture.",
  },
  // 添加更多用户
];

export const Map = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  // 切换到上一个用户
  const goToPrevious = useCallback(() => {
    if (currentIndex > 0) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex - 1,
        animated: true,
      });
    }
  }, [currentIndex]);

  // 切换到下一个用户
  const goToNext = useCallback(() => {
    if (currentIndex < users.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    }
  }, [currentIndex]);

  const renderItem = ({item, index}: {item: User; index: number}) => {
    return (
      <View style={{flex: 1, width: width}}>
        <ShowMap item={item} key={index} />
      </View>
    );
  };

  const onViewableItemsChanged = useCallback(({viewableItems}) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }, []);

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50,
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={users}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        keyExtractor={item => item.id}
      />

      {/* 左右切换按钮 */}
      {currentIndex > 0 && (
        <TouchableOpacity
          style={[styles.navButton, styles.navButtonLeft]}
          onPress={goToPrevious}
          activeOpacity={0.7}>
          <Icon
            name="chevron-left-outline"
            width={28}
            height={28}
            fill="white"
          />
        </TouchableOpacity>
      )}
      {currentIndex < users.length - 1 && (
        <TouchableOpacity
          style={[styles.navButton, styles.navButtonRight]}
          onPress={goToNext}
          activeOpacity={0.7}>
          <Icon
            name="chevron-right-outline"
            width={28}
            height={28}
            fill="white"
          />
        </TouchableOpacity>
      )}
    </View>
  );
};
