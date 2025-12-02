import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Keyboard,
  Animated,
  TouchableWithoutFeedback,
  Dimensions,
} from 'react-native';
import {styles} from '../styles/startingPointStyle';
import {Icon, Input} from '@ui-kitten/components';
import {useDispatch, useSelector} from 'react-redux';
import {setStartingPoint} from '../../../../store/components/startingPointSlice';
import {searchPlace, parseLocation, SearchResult} from '../../../../api';
import {StartingPointRootState} from '../../../../store/type/startingPointState';
import {DateRangeRootState} from '../../../../store/type/dateState';

const {height} = Dimensions.get('window');
const hotelIcon = require('../../../../../assets/Icon/tabbar/School.png');

export const StartingPoint = ({navigation, route}): React.ReactElement => {
  const dispatch = useDispatch();
  // 获取传递过来的 cardId
  const {cardId} = route.params || {};

  // 从 Redux 中获取当前 cardId 对应的起始点（用于回显）
  const existingStartingPoint = useSelector((state: StartingPointRootState) =>
    cardId ? state.startingPoint.startingPoints[cardId] : null,
  );

  // 获取所有起始点数据（用于复制功能）
  const allStartingPoints = useSelector(
    (state: StartingPointRootState) => state.startingPoint.startingPoints,
  );

  // 获取日期范围（用于显示天数信息）
  const selectedRange = useSelector(
    (state: DateRangeRootState) => state.date.selectedRange,
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<SearchResult | null>(
    null,
  );
  const inputRef = useRef<any>(null);
  const searchTimerRef = useRef<NodeJS.Timeout | null>(null);

  // 复制弹窗相关状态
  const [copyModalVisible, setCopyModalVisible] = useState(false);
  const slideCopyAnim = useRef(new Animated.Value(height)).current;
  const [copyBackgroundOpacity] = useState(new Animated.Value(0));

  /**
   * 复制弹窗动画效果
   */
  useEffect(() => {
    if (copyModalVisible) {
      Animated.parallel([
        Animated.spring(slideCopyAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 50,
          friction: 8,
        }),
        Animated.timing(copyBackgroundOpacity, {
          toValue: 0.5,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.spring(slideCopyAnim, {
          toValue: height,
          useNativeDriver: true,
          tension: 50,
          friction: 8,
        }),
        Animated.timing(copyBackgroundOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [copyModalVisible, slideCopyAnim, copyBackgroundOpacity]);

  /**
   * 组件加载时，回显已保存的起始点
   */
  useEffect(() => {
    if (existingStartingPoint) {
      // 将已保存的起始点设置为选中状态
      const {longitude, latitude} = existingStartingPoint.location;
      const locationString = `${longitude},${latitude}`;

      setSelectedLocation({
        id: `existing-${cardId}`,
        name: existingStartingPoint.name,
        address: existingStartingPoint.address,
        location: locationString,
        cityname: existingStartingPoint.cityname || '',
        adname: existingStartingPoint.adname || '',
        pname: existingStartingPoint.pname || '',
      });

      // 在搜索框中显示地名
      setSearchQuery(existingStartingPoint.name);
    }

    // 组件卸载时清理定时器
    return () => {
      if (searchTimerRef.current) {
        clearTimeout(searchTimerRef.current);
      }
    };
  }, [cardId, existingStartingPoint]);

  /**
   * 调用高德地图 API 搜索地点
   */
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

    // 如果用户修改了搜索内容，清除之前的选中状态
    if (selectedLocation && text !== selectedLocation.name) {
      setSelectedLocation(null);
    }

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
   * 选择搜索结果
   */
  const handleSelectResult = (result: SearchResult) => {
    setSelectedLocation(result);
    setSearchQuery(result.name);
    setSearchResults([]);
    Keyboard.dismiss();
  };

  /**
   * 格式化日期
   */
  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      month: 'numeric',
      day: 'numeric',
    });
  };

  /**
   * 计算每一天的日期信息
   */
  const getDayInfo = (dayNumber: number) => {
    if (selectedRange && selectedRange.startDate) {
      const start = new Date(selectedRange.startDate);
      const currentDate = new Date(start);
      currentDate.setDate(currentDate.getDate() + dayNumber - 1);
      return formatDate(currentDate);
    }
    return '';
  };

  /**
   * 获取可以复制的天数列表（排除当前天，只显示已设置起始点的天）
   */
  const getAvailableDays = () => {
    return Object.keys(allStartingPoints)
      .filter(key => key !== cardId) // 排除当前天
      .map(key => ({
        cardId: key,
        dayNumber: parseInt(key, 10),
        date: getDayInfo(parseInt(key, 10)),
        startingPoint: allStartingPoints[key],
      }))
      .sort((a, b) => a.dayNumber - b.dayNumber); // 按天数排序
  };

  /**
   * 从其他天复制起始点
   */
  const handleCopyFromDay = (sourceCardId: string) => {
    const sourceStartingPoint = allStartingPoints[sourceCardId];
    if (sourceStartingPoint && cardId) {
      // 直接复制起始点信息到当前天
      dispatch(
        setStartingPoint({
          cardId,
          startingPoint: sourceStartingPoint,
        }),
      );

      // 更新本地显示状态
      const {longitude, latitude} = sourceStartingPoint.location;
      const locationString = `${longitude},${latitude}`;

      setSelectedLocation({
        id: `copied-${sourceCardId}-${cardId}`,
        name: sourceStartingPoint.name,
        address: sourceStartingPoint.address,
        location: locationString,
        cityname: sourceStartingPoint.cityname || '',
        adname: sourceStartingPoint.adname || '',
        pname: sourceStartingPoint.pname || '',
      });

      setSearchQuery(sourceStartingPoint.name);

      // 关闭弹窗
      setCopyModalVisible(false);
    }
  };

  /**
   * 确认选择并保存到 Redux
   */
  const handleConfirm = () => {
    if (selectedLocation && cardId) {
      const {longitude, latitude} = parseLocation(selectedLocation.location);
      dispatch(
        setStartingPoint({
          cardId,
          startingPoint: {
            name: selectedLocation.name,
            address: selectedLocation.address,
            location: {
              longitude,
              latitude,
            },
            cityname: selectedLocation.cityname,
            adname: selectedLocation.adname,
            pname: selectedLocation.pname,
          },
        }),
      );
      navigation.goBack();
    }
  };

  /**
   * 渲染搜索结果项
   */
  const renderSearchItem = ({item}: {item: SearchResult}) => (
    <TouchableOpacity
      style={styles.searchResultItem}
      onPress={() => handleSelectResult(item)}>
      <View style={styles.searchResultContent}>
        <Icon name="pin-outline" width={22} height={22} fill="#666" />
        <View style={styles.searchResultTextContainer}>
          <Text style={styles.searchResultName}>{item.name}</Text>
          <Text style={styles.searchResultAddress} numberOfLines={1}>
            {item.address || `${item.pname} ${item.cityname} ${item.adname}`}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  /**
   * 渲染可复制的天数列表项
   */
  const renderCopyItem = ({
    item,
  }: {
    item: {
      cardId: string;
      dayNumber: number;
      date: string;
      startingPoint: any;
    };
  }) => (
    <TouchableOpacity
      style={styles.copyItem}
      onPress={() => handleCopyFromDay(item.cardId)}
      activeOpacity={0.7}>
      <View style={styles.copyItemHeader}>
        <Text style={styles.copyItemDay}>Day {item.dayNumber}</Text>
        <Text style={styles.copyItemDate}>{item.date}</Text>
      </View>
      <View style={styles.copyItemContent}>
        <Icon name="map-outline" width={20} height={20} fill="#666" />
        <View style={styles.copyItemTextContainer}>
          <Text style={styles.copyItemName} numberOfLines={1}>
            {item.startingPoint.name}
          </Text>
          <Text style={styles.copyItemAddress} numberOfLines={1}>
            {item.startingPoint.address}
          </Text>
        </View>
      </View>
      <Icon
        name="arrow-ios-forward-outline"
        width={20}
        height={20}
        fill="#999"
        style={styles.copyItemArrow}
      />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon
            name="close-outline"
            width={33}
            height={33}
            style={{marginLeft: 12}}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleConfirm}
          disabled={!selectedLocation || !cardId}>
          <Text
            style={[
              styles.confirm,
              {color: selectedLocation && cardId ? '#007AFF' : '#ccc'},
            ]}>
            Confirm
          </Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.title}>Add a hotel or accommodation</Text>
      <View style={{alignItems: 'center', justifyContent: 'center'}}>
        {/* 第一种方式：在 app 内订酒店 */}
        <TouchableOpacity
          style={styles.bookingContainer}
          onPress={() => navigation.navigate('hotel')}>
          <Image
            source={hotelIcon}
            style={{width: 30, height: 30, marginLeft: 10}}
          />
          <Text style={[styles.bookText, {marginRight: 110}]}>
            Booking a hotel
          </Text>
        </TouchableOpacity>

        <View style={styles.line} />

        {/* 第二种方式：通过搜索地名确定位置 */}
        <Text style={[{marginBottom: 12}, styles.infoText]}>
          Search for a location to get your starting point
        </Text>
        <Input
          ref={inputRef}
          placeholder="输入地点名称搜索..."
          value={searchQuery}
          onChangeText={handleInputChange}
          accessoryLeft={
            <Icon name="search-outline" width={28} height={28} fill="#000" />
          }
          accessoryRight={
            isSearching ? (
              <ActivityIndicator size="small" color="#007AFF" />
            ) : searchQuery ? (
              <TouchableOpacity
                onPress={() => {
                  setSearchQuery('');
                  setSearchResults([]);
                  setSelectedLocation(null);
                }}>
                <Icon name="close-circle" width={22} height={22} fill="#999" />
              </TouchableOpacity>
            ) : undefined
          }
          style={styles.input}
        />

        {/* 搜索结果列表 */}
        {searchResults.length > 0 && (
          <View style={styles.searchResultsContainer}>
            <FlatList
              data={searchResults}
              keyExtractor={item => item.id}
              renderItem={renderSearchItem}
              style={styles.searchResultsList}
              keyboardShouldPersistTaps="handled"
            />
          </View>
        )}

        <View style={styles.line} />

        {/* 第三种方式：从其他天复制 */}
        <Text style={styles.infoText}>
          Copy the starting point from other days
        </Text>
        <TouchableOpacity
          style={styles.bookingContainer}
          onPress={() => setCopyModalVisible(true)}>
          <Icon
            name="copy-outline"
            width={30}
            height={30}
            style={{marginLeft: 10}}
          />
          <Text style={[styles.bookText, {marginRight: 100}]}>
            Copy from other days
          </Text>
        </TouchableOpacity>

        <View style={styles.line} />

        {/* 第四种方式：导入已订酒店 */}
        <Text style={styles.infoText}>
          Import your booked hotels to get your starting location
        </Text>
        <TouchableOpacity style={styles.bookingContainer}>
          <Icon
            name="cloud-upload-outline"
            width={30}
            height={30}
            style={{marginLeft: 10}}
          />
          <Text style={[styles.bookText, {marginRight: 127}]}>
            Import hotel
          </Text>
        </TouchableOpacity>
      </View>

      {/* 复制弹窗 */}
      {copyModalVisible && (
        <>
          <TouchableWithoutFeedback onPress={() => setCopyModalVisible(false)}>
            <Animated.View
              style={[
                styles.copyModalBackground,
                {opacity: copyBackgroundOpacity},
              ]}
            />
          </TouchableWithoutFeedback>
          <Animated.View
            style={[
              styles.copyModalContainer,
              {transform: [{translateY: slideCopyAnim}]},
            ]}>
            {/* 顶部滑动指示器 */}
            <View style={styles.dragIndicatorContainer}>
              <View style={styles.dragIndicator} />
            </View>

            {/* 标题 */}
            <Text style={styles.copyModalTitle}>Copy from other days</Text>

            {/* 可复制的天数列表 */}
            {getAvailableDays().length > 0 ? (
              <FlatList
                data={getAvailableDays()}
                keyExtractor={item => item.cardId}
                renderItem={renderCopyItem}
                style={styles.copyList}
                showsVerticalScrollIndicator={false}
              />
            ) : (
              <View style={styles.emptyContainer}>
                <Icon name="inbox-outline" width={60} height={60} fill="#ccc" />
                <Text style={styles.emptyText}>
                  No other days have a starting point set
                </Text>
              </View>
            )}

            {/* 取消按钮 */}
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setCopyModalVisible(false)}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </Animated.View>
        </>
      )}
    </View>
  );
};
