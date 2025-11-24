import React, {useState, useRef, useCallback} from 'react';
import {View, Text, SafeAreaView, ScrollView, FlatList} from 'react-native';
import {ShowMap} from './showMap';
import {styles} from './styles/index';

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

  const renderItem = ({item}: {item: User; index: number}) => {
    return <ShowMap item={item} />;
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
    <SafeAreaView>
      <FlatList
        ref={flatListRef}
        data={users}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        keyExtractor={item => item.id}
      />

      {/* 添加页面指示器 */}
      {/* <View style={styles.paginationContainer}>
        {users.map((_, index) => (
          <View
            key={index}
            style={[
              styles.paginationDot,
              index === currentIndex && styles.paginationDotActive,
            ]}
          />
        ))}
      </View> */}
    </SafeAreaView>
  );
};
