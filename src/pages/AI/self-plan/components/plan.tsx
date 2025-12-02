import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  SafeAreaView,
  Keyboard,
  Animated,
  Dimensions,
} from 'react-native';
import {styles} from '../styles/planStyle';
import {Icon} from '@ui-kitten/components';
import {Remark} from './add-remark';
import {AddList} from './add-list';
import {SearchModal} from './search-modal';
import {useDispatch, useSelector} from 'react-redux';
import {setPlanLocation} from '../../../../store/components/planLocationSlice';
import {searchPlace, parseLocation, SearchResult} from '../../../../api';
import {PlanLocationRootState} from '../../../../store/type/planLocationState';
import {ShowLocation} from './show-location';

const {height} = Dimensions.get('window');

const recommendData = [
  {
    id: 1,
    imgUrl: require('../../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    location: 'Bird Nest',
  },
  {
    id: 2,
    imgUrl: require('../../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    location: 'Bird Nest',
  },
  {
    id: 3,
    imgUrl: require('../../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    location: 'Bird Nest',
  },
];

const RecommendCard = ({item}): React.ReactElement => {
  return (
    <View style={styles.cardWrapper}>
      <View style={styles.recommendContainer}>
        <Image
          source={item.imgUrl}
          resizeMode="cover"
          style={styles.recommendImg}
        />
        <View style={styles.textContainer}>
          <Text style={styles.locationText} numberOfLines={2}>
            {item.location}
          </Text>
        </View>
        <View style={styles.iconContainer}>
          <Icon name="plus-square-outline" width={28} height={28} fill="grey" />
        </View>
      </View>
    </View>
  );
};

export const Plan = ({
  planId,
  onAdd,
  onDelete,
  onSetting,
}): React.ReactElement => {
  const dispatch = useDispatch();

  // 从 Redux 中获取当前 planId 对应的地点信息（用于回显）
  const existingLocation = useSelector((state: PlanLocationRootState) =>
    planId ? state.planLocation.planLocations[planId] : null,
  );

  const [remarkBoxes, setRemarkBoxes] = useState<
    {
      id: number;
      isExpanded: boolean;
      isEditing: boolean;
      text: string;
      contentHeight: number;
    }[]
  >([]);
  const [showRecommend, setShowRecommend] = useState<boolean>(true);
  const [isCreatingChecklist, setCreatingChecklist] = useState(false);

  // 搜索相关状态
  const [searchModalVisible, setSearchModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<SearchResult | null>(
    null,
  );
  const inputRef = useRef<any>(null);
  const searchTimerRef = useRef<NodeJS.Timeout | null>(null);
  const slideSearchAnim = useRef(new Animated.Value(height)).current;
  const [searchBackgroundOpacity] = useState(new Animated.Value(0));

  /**
   * 搜索弹窗动画效果
   */
  useEffect(() => {
    if (searchModalVisible) {
      Animated.parallel([
        Animated.spring(slideSearchAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 50,
          friction: 8,
        }),
        Animated.timing(searchBackgroundOpacity, {
          toValue: 0.5,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.spring(slideSearchAnim, {
          toValue: height,
          useNativeDriver: true,
          tension: 50,
          friction: 8,
        }),
        Animated.timing(searchBackgroundOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [searchModalVisible, slideSearchAnim, searchBackgroundOpacity]);

  /**
   * 组件加载时，回显已保存的地点
   */
  useEffect(() => {
    if (existingLocation) {
      const {longitude, latitude} = existingLocation.location;
      const locationString = `${longitude},${latitude}`;

      setSelectedLocation({
        id: `existing-${planId}`,
        name: existingLocation.name,
        address: existingLocation.address,
        location: locationString,
        cityname: existingLocation.cityname || '',
        adname: existingLocation.adname || '',
        pname: existingLocation.pname || '',
      });
    }

    // 组件卸载时清理定时器
    return () => {
      if (searchTimerRef.current) {
        clearTimeout(searchTimerRef.current);
      }
    };
  }, [planId, existingLocation]);

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const results = await searchPlace(query);
      setSearchResults(results);
    } catch (error) {
      console.error('搜索地点失败:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  /**
   * 处理输入框变化（带防抖优化）
   */
  const handleInputChange = (text: string) => {
    setSearchQuery(text);

    // 清除之前的定时器
    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current);
    }

    // 如果输入为空，立即清空结果
    if (!text.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    // 显示加载状态
    setIsSearching(true);

    // 设置新的定时器：500ms 后才发送请求
    searchTimerRef.current = setTimeout(() => {
      handleSearch(text);
    }, 500);
  };

  /**
   * 选择搜索结果并保存
   */
  const handleSelectResult = (result: SearchResult) => {
    setSelectedLocation(result);

    // 保存到 Redux
    if (planId) {
      const {longitude, latitude} = parseLocation(result.location);
      dispatch(
        setPlanLocation({
          planId,
          location: {
            name: result.name,
            address: result.address,
            location: {
              longitude,
              latitude,
            },
            cityname: result.cityname,
            adname: result.adname,
            pname: result.pname,
          },
        }),
      );
    }

    // 关闭弹窗
    setSearchModalVisible(false);
    setSearchQuery('');
    setSearchResults([]);
    Keyboard.dismiss();
  };

  /**
   * 打开搜索弹窗
   */
  const handleOpenSearchModal = () => {
    setSearchModalVisible(true);
  };

  /**
   * 关闭搜索弹窗
   */
  const handleCloseSearchModal = () => {
    setSearchModalVisible(false);
    setSearchQuery('');
    setSearchResults([]);
    Keyboard.dismiss();
  };

  /**
   * 清空搜索
   */
  const handleClearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
  };

  const renderItem = ({item}) => <RecommendCard item={item} />;

  const handlePriceTagPress = () => {
    if (remarkBoxes.length < 3) {
      setRemarkBoxes([
        ...remarkBoxes,
        {
          id: Date.now(),
          isExpanded: false,
          isEditing: false,
          text: '',
          contentHeight: 60,
        },
      ]);
    }
  };

  /**
   * 处理备注框点击
   * 第一次点击：展开显示图标
   * 第二次点击：进入编辑模式
   */
  const handleTipPress = (id: number) => {
    setRemarkBoxes(
      remarkBoxes.map(box => {
        if (box.id === id) {
          if (!box.isExpanded) {
            return {...box, isExpanded: true};
          } else if (!box.isEditing) {
            return {...box, isEditing: true};
          }
        }
        return box;
      }),
    );
  };

  const handleRemarkTextChange = (id: number, text: string) => {
    setRemarkBoxes(
      remarkBoxes.map(box => (box.id === id ? {...box, text} : box)),
    );
  };

  const handleContentSizeChange = (
    id: number,
    event: {nativeEvent: {contentSize: {height: number}}},
  ) => {
    const newHeight = event.nativeEvent.contentSize.height;
    // 计算总高度：内容高度 + 图标区域高度(40) + 内边距(20)
    const totalHeight = Math.max(80, newHeight + 60);
    setRemarkBoxes(
      remarkBoxes.map(box =>
        box.id === id ? {...box, contentHeight: totalHeight} : box,
      ),
    );
  };

  const handleRemoveRemarkBox = (id: number) => {
    setRemarkBoxes(remarkBoxes.filter(box => box.id !== id));
  };

  const handleCollapseRemarkBox = (id: number) => {
    setRemarkBoxes(
      remarkBoxes.map(box =>
        box.id === id
          ? {
              ...box,
              isExpanded: false,
              isEditing: false,
              contentHeight: 60,
            }
          : box,
      ),
    );
  };

  return (
    <SafeAreaView>
      <View style={styles.searchWrapper}>
        <View style={styles.addContainer}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Add location</Text>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity onPress={onSetting}>
                <Icon
                  name="more-horizontal"
                  width={22}
                  height={22}
                  fill="black"
                  style={{marginRight: 20}}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={onAdd}>
                <Icon name="plus" width={22} height={22} fill="black" />
              </TouchableOpacity>
            </View>
          </View>

          {/* 备注框 */}
          {remarkBoxes.map(box => (
            <Remark
              key={box.id}
              box={box}
              onPress={handleTipPress}
              onTextChange={handleRemarkTextChange}
              onContentSizeChange={handleContentSizeChange}
              onRemove={handleRemoveRemarkBox}
              onCollapse={handleCollapseRemarkBox}
            />
          ))}

          {/* 清单 */}
          <AddList
            visible={isCreatingChecklist}
            onVisibilityChange={setCreatingChecklist}
          />

          {/* 地点 */}
          <ShowLocation location={'Bird Nest'} />

          {/* 搜索框 */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 15,
            }}>
            <TouchableOpacity onPress={handleOpenSearchModal}>
              <View style={styles.searchContainer}>
                <Icon name="pin" width={20} height={20} fill="#707275" />
                <Text
                  style={[
                    styles.placeholder,
                    selectedLocation && {color: '#000', fontWeight: '600'},
                  ]}
                  numberOfLines={1}>
                  {selectedLocation
                    ? selectedLocation.name
                    : 'Search the location'}
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={handlePriceTagPress}>
              <Icon
                name="pricetags-outline"
                width={34}
                height={34}
                style={{marginLeft: 15}}
                fill="#707275"
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setCreatingChecklist(true)}>
              <Icon
                name="list-outline"
                width={35}
                height={35}
                style={{marginLeft: 15}}
                fill="#707275"
              />
            </TouchableOpacity>
          </View>

          {/* 地点推荐 */}
          <TouchableOpacity
            style={styles.locationRecommend}
            onPress={() => setShowRecommend(!showRecommend)}>
            <Icon
              name={
                showRecommend ? 'chevron-down-outline' : 'chevron-right-outline'
              }
              width={25}
              height={25}
              fill="grey"
            />
            <Text style={styles.recommendText}>地点推荐</Text>
          </TouchableOpacity>
          <View>
            {showRecommend && (
              <FlatList
                data={recommendData}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                showsHorizontalScrollIndicator={false}
                horizontal
              />
            )}
          </View>
        </View>
      </View>

      <SearchModal
        visible={searchModalVisible}
        onClose={handleCloseSearchModal}
        searchQuery={searchQuery}
        onSearchQueryChange={handleInputChange}
        searchResults={searchResults}
        isSearching={isSearching}
        onSelectResult={handleSelectResult}
        slideSearchAnim={slideSearchAnim}
        searchBackgroundOpacity={searchBackgroundOpacity}
        inputRef={inputRef}
        onClearSearch={handleClearSearch}
      />
    </SafeAreaView>
  );
};
