import {Divider, Icon, Input} from '@ui-kitten/components';
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import {styles} from './styles/socialHomeStyle';
import {SafeAreaView} from 'react-native-safe-area-context';

const guessData = [
  {
    id: 1,
    context: 'swt赴美带薪岗位',
    status: 'normal',
  },
  {
    id: 2,
    context: 'ella BlackPink',
    status: 'normal',
  },
  {
    id: 3,
    context: '小巷人家',
    status: 'normal',
  },
  {
    id: 4,
    context: '王安宇高考语文',
    status: 'hot',
  },
  {
    id: 5,
    context: 'swt赴美带薪岗位',
    status: 'normal',
  },
  {
    id: 6,
    context: 'swt赴美带薪岗位',
    status: 'normal',
  },
  {
    id: 7,
    context: 'swt赴美带薪岗位',
    status: 'normal',
  },
];

const hotData = [
  {
    num: 1,
    text: '冰雪经济 是时候去赏雪',
    views: '965万',
    isNew: true,
  },
  {
    num: 2,
    text: '一觉醒来所有人都在捡橘子',
    views: '927.2万',
    isHot: true,
  },
  {num: 3, text: '爱宝为了干饭六亲不认', views: '708.4万'},
  {num: 4, text: '爱宝为了干饭六亲不认', views: '708.4万'},
  {num: 5, text: '爱宝为了干饭六亲不认', views: '708.4万'},
  {num: 6, text: '爱宝为了干饭六亲不认', views: '708.4万'},
  {num: 7, text: '爱宝为了干饭六亲不认', views: '708.4万'},
  {
    num: 8,
    text: '一觉醒来所有人都在捡橘子',
    views: '927.2万',
    isHot: true,
  },
];

const HotTag = () => {
  return (
    <View style={styles.hotTagWrapper}>
      <Text style={styles.hotTag}>热</Text>
    </View>
  );
};

const NewTag = () => {
  return (
    <View>
      <Text style={styles.newTag}>新</Text>
    </View>
  );
};

export const SocialHome = ({navigation}): React.ReactElement => {
  const leftColumn = guessData.filter(item => item.id % 2 !== 0);
  const rightColumn = guessData.filter(item => item.id % 2 === 0);
  return (
    <SafeAreaView>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <View style={styles.headerWrapper}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}>
              <Icon
                name="arrow-ios-back-outline"
                fill="#666"
                width={24}
                height={24}
              />
            </TouchableOpacity>
            <View style={styles.searchContainer}>
              <Icon
                name="search-outline"
                fill="#666"
                width={20}
                height={20}
                style={styles.searchIcon}
              />
              <TextInput
                placeholder="swt赴美带薪岗位"
                style={styles.searchInput}
              />
            </View>
            <TouchableOpacity style={styles.searchButton}>
              <Text style={styles.searchText}>搜索</Text>
            </TouchableOpacity>
          </View>

          {/* 历史记录部分 */}
          <View style={styles.historySection}>
            <View style={styles.historyHeader}>
              <Text style={styles.historyTitle}>历史记录</Text>
              <TouchableOpacity>
                <Icon
                  name="trash-2-outline"
                  fill="#666"
                  width={20}
                  height={20}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.historyTags}>
              <TouchableOpacity style={styles.historyTag}>
                <Text style={styles.historyText}>Indian Head Resort</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.historyTag}>
                <Text style={styles.historyText}>IE基金会 english level</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.historyTag}>
                <Text style={styles.historyText}>IE基金会口语分数</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.historyTag}>
                <Text style={styles.historyText}>phd是什么</Text>
              </TouchableOpacity>
            </View>

            {/* 猜你想搜部分 */}
            <View style={styles.guessSection}>
              <View style={styles.guessHeader}>
                <Text style={styles.guessTitle}>猜你想搜</Text>
                <View style={styles.guessControls}>
                  <Icon
                    name="refresh-outline"
                    fill="#666"
                    width={18}
                    height={18}
                  />
                  <Icon
                    name="eye-outline"
                    fill="#666"
                    width={18}
                    height={18}
                    style={{marginLeft: 10}}
                  />
                </View>
              </View>

              <View style={styles.guessWrapper}>
                <View style={styles.guessColumn}>
                  {leftColumn.map((item, index) => (
                    <View key={index} style={styles.guessRow}>
                      <Text style={styles.guessText}>{item.context}</Text>
                      {item.status === 'hot' ? <HotTag /> : null}
                    </View>
                  ))}
                </View>
                <View style={styles.guessColumn}>
                  {rightColumn.map((item, index) => (
                    <View key={index} style={styles.guessRow}>
                      <Text style={styles.guessText}>{item.context}</Text>
                      {item.status === 'hot' ? <HotTag /> : null}
                    </View>
                  ))}
                </View>
              </View>
            </View>

            {/* 热点列表部分 */}
            <View>
              <View style={styles.hotHeader}>
                <View style={styles.hotIcon}>
                  <Icon
                    name="trending-up-outline"
                    fill="#ff4d4f"
                    width={20}
                    height={20}
                  />
                  <Text style={styles.hotTitle}>小红书热点</Text>
                </View>
              </View>

              {/* 热点列表项 */}
              <View>
                {hotData.map((item, index) => (
                  <>
                    <View key={index} style={styles.hotItem}>
                      <Text
                        style={[
                          styles.hotItemNumber,
                          index < 3 ? styles.hotItemNumberTop : null,
                        ]}>
                        {item.num}
                      </Text>
                      <Text style={styles.hotItemText}>{item.text}</Text>
                      {item.isNew && <NewTag />}
                      {item.isHot && <HotTag />}
                      <Text style={styles.viewCount}>{item.views}</Text>
                    </View>
                    <Divider />
                  </>
                ))}
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
