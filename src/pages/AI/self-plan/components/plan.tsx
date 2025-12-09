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
import {useSelector} from 'react-redux';
import {searchPlace, parseLocation, SearchResult} from '../../../../api';
import {PlanLocationRootState} from '../../../../store/type/planLocationState';
import {ShowLocation} from './show-location';
import {RecommendCard} from './recomend-card';

const {height} = Dimensions.get('window');

const recommendData = [
  {
    id: 1,
    imgUrl: require('../../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    location: 'Bird Nest',
    description:
      '国家体育场，位于北京奥林匹克公园，是2008年北京奥运会的主体育场，并承担了2022年北京冬奥会和冬残奥会的开闭幕式。其独特的外观由钢架交错形成，如树枝编织成的鸟巢，由近91,000个座位构成。鸟巢不仅是标志性建筑，也是中国现代建筑的代表，并且在奥运会后已成为重要的体育和文化活动场所',
  },
  {
    id: 2,
    imgUrl: require('../../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    location: 'Bird Nest',
    description:
      '国家体育场，位于北京奥林匹克公园，是2008年北京奥运会的主体育场，并承担了2022年北京冬奥会和冬残奥会的开闭幕式。其独特的外观由钢架交错形成，如树枝编织成的鸟巢，由近91,000个座位构成。鸟巢不仅是标志性建筑，也是中国现代建筑的代表，并且在奥运会后已成为重要的体育和文化活动场所',
  },
  {
    id: 3,
    imgUrl: require('../../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    location: 'Bird Nest',
    description:
      '国家体育场，位于北京奥林匹克公园，是2008年北京奥运会的主体育场，并承担了2022年北京冬奥会和冬残奥会的开闭幕式。其独特的外观由钢架交错形成，如树枝编织成的鸟巢，由近91,000个座位构成。鸟巢不仅是标志性建筑，也是中国现代建筑的代表，并且在奥运会后已成为重要的体育和文化活动场所',
  },
];

export const Plan = ({
  planId,
  index,
  onAdd,
  onDelete,
  onSetting,
  onChange,
  onAddToNextPlan,
}: {
  planId: string;
  index: number;
  onAdd: () => void;
  onDelete: () => void;
  onSetting: () => void;
  onChange: (data: any) => void;
  onAddToNextPlan?: (item: any) => void;
}): React.ReactElement => {
  // 从 Redux 中获取当前 planId 对应的地点信息（用于回显）
  const existingLocation = useSelector((state: PlanLocationRootState) =>
    planId ? state.planLocation.planLocations[planId] : null,
  );

  const [displayLocation, setDisplayLocation] = useState<{
    location: string;
    description: string;
    imgUrl: string | number;
    photos?: string[];
  } | null>(null); // 初始为 null，不显示默认地点

  const [remarkBoxes, setRemarkBoxes] = useState<
    {
      id: number;
      isExpanded: boolean;
      isEditing: boolean;
      text: string;
      contentHeight: number;
    }[]
  >([]);
  // 清单数据状态
  const [checklistData, setChecklistData] = useState<{
    title: string;
    items: {id: number; value: string}[];
  }>({
    title: '添加标题',
    items: [{id: 1, value: ''}],
  });

  const [showRecommend, setShowRecommend] = useState<boolean>(true);
  const [isCreatingChecklist, setCreatingChecklist] = useState(false);
  const [isShowLocationVisible, setIsShowLocationVisible] = useState(false);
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
  const skipUpdateRef = useRef(false);

  /**
   * 统一通知父组件数据变化
   */
  const notifyParent = (
    locationData: any = null,
    remarks: any[] | null = null,
    checklist: any = null,
  ) => {
    if (!onChange) return;

    // 使用传入的最新值，或者回退到当前 state
    // 注意：这里需要构建完整的 PlanLocation 对象
    // 对于 locationData，如果传入 null，我们尝试从 displayLocation 或 selectedLocation 构建
    // 但 displayLocation 只用于 UI 显示，可能不包含完整的经纬度等信息
    // 最好是维护一个 currentPlanData ref 或者 state，或者在每次变化时重新构建
    // 鉴于组件结构，我们尝试重新收集数据。

    // 收集地点数据
    let finalLocation = locationData;
    if (!finalLocation && selectedLocation) {
      const {longitude, latitude} = parseLocation(selectedLocation.location);
      finalLocation = {
        name: selectedLocation.name,
        address: selectedLocation.address,
        location: {longitude, latitude},
        cityname: selectedLocation.cityname,
        adname: selectedLocation.adname,
        pname: selectedLocation.pname,
        imgUrl: displayLocation?.imgUrl,
        photos: displayLocation?.photos,
      };
    }

    // 收集备注
    const finalRemarks =
      remarks ||
      remarkBoxes.map(box => ({
        id: box.id,
        text: box.text,
      }));

    // 收集清单
    // 如果 isCreatingChecklist 为 false 且没有显式传入 checklist (表示删除)，则 visible 为 false
    // 但这里 checklist 参数通常传的是 data，visible 状态由 isCreatingChecklist 决定
    // 稍微复杂的是 isCreatingChecklist 变化时也要通知
    const currentChecklistData = checklist || checklistData;
    const finalChecklist = {
      title: currentChecklistData.title,
      items: currentChecklistData.items,
      visible:
        checklist && checklist.visible !== undefined
          ? checklist.visible
          : isCreatingChecklist,
    };
    // 如果 checklist 参数包含 visible，则使用它，否则使用 state 中的 isCreatingChecklist
    // 这里逻辑有点绕，我们简化：
    // 任何时候调用 notifyParent，我们都取最新的状态。
    // 如果调用者传递了 updates，覆盖对应的部分。

    const payload = {
      ...(finalLocation || {}), // 如果没有地点数据，可能发空对象？或者父组件处理
      remarks: finalRemarks,
      checklist: {
        ...currentChecklistData,
        visible:
          checklist && checklist.visible !== undefined
            ? checklist.visible
            : isCreatingChecklist,
      },
    };

    onChange(payload);
  };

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
   * 组件加载或 Redux 数据变化时，回显/更新地点
   */
  useEffect(() => {
    if (skipUpdateRef.current) {
      skipUpdateRef.current = false;
      return;
    }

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
        type: '',
        photos: existingLocation.photos || [],
      });

      setDisplayLocation({
        location: existingLocation.name,
        description: existingLocation.address,
        imgUrl: existingLocation.imgUrl || recommendData[0].imgUrl,
        photos: existingLocation.photos || [],
      });
      setIsShowLocationVisible(true);

      if (existingLocation.remarks) {
        setRemarkBoxes(
          existingLocation.remarks.map(r => ({
            id: r.id,
            text: r.text,
            isExpanded: true,
            isEditing: false,
            contentHeight: 60,
          })),
        );
      } else {
        setRemarkBoxes([]);
      }

      if (existingLocation.checklist) {
        setChecklistData({
          title: existingLocation.checklist.title,
          items: existingLocation.checklist.items,
        });
        setCreatingChecklist(existingLocation.checklist.visible);
      } else {
        setChecklistData({title: '添加标题', items: [{id: 1, value: ''}]});
        setCreatingChecklist(false);
      }
    } else {
      // 如果 existingLocation 为空（例如被清空），则重置所有状态
      setSelectedLocation(null);
      setDisplayLocation(null);
      setIsShowLocationVisible(false);
      setRemarkBoxes([]);
      setChecklistData({title: '添加标题', items: [{id: 1, value: ''}]});
      setCreatingChecklist(false);
    }
  }, [planId, existingLocation]);

  const handleAddRecommendLocation = (item: any) => {
    // 如果当前 Plan 已经有地点了，且提供了 onAddToNextPlan 回调，则添加到下一个 Plan
    if (displayLocation && onAddToNextPlan) {
      onAddToNextPlan(item);
      return;
    }

    const newData = {
      location: item.location,
      description: item.description,
      imgUrl: item.imgUrl,
      photos: [], // 推荐数据暂无多图，传空数组
    };
    setDisplayLocation(newData);
    setIsShowLocationVisible(true);

    // 通知父组件数据变化
    notifyParent({
      name: item.location,
      address: item.description,
      location: {longitude: '0', latitude: '0'}, // 占位
      imgUrl:
        typeof item.imgUrl === 'string'
          ? item.imgUrl
          : Image.resolveAssetSource(item.imgUrl).uri, // 尝试处理 require 图片
      photos: [],
    });
  };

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
   * 处理输入框变化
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

    const imgUrl =
      result.photos && result.photos.length > 0
        ? result.photos[0]
        : recommendData[0].imgUrl;

    const photos = result.photos || [];

    setDisplayLocation({
      location: result.name,
      description: result.address || result.type || '暂无详细描述',
      imgUrl: imgUrl,
      photos: photos,
    });
    setIsShowLocationVisible(true);

    // 通知父组件
    const {longitude, latitude} = parseLocation(result.location);
    notifyParent({
      name: result.name,
      address: result.address,
      location: {
        longitude,
        latitude,
      },
      cityname: result.cityname,
      adname: result.adname,
      pname: result.pname,
      imgUrl: typeof imgUrl === 'string' ? imgUrl : '',
      photos: photos,
    });

    // 标记为跳过下一次更新（不再 dispatch，但如果 Confirm 后回显，还是需要的）
    // 但现在 Confirm 在父组件，Confirm 后 Redux 更新，useEffect 还是会触发。
    // 此时现有数据应该包含了图片，所以回显也是正确的（因为 Redux 现在存图片了）。
    // 所以其实 skipUpdateRef 可能不再必须，
    skipUpdateRef.current = true;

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
    setSelectedLocation(null);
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

  const renderItem = ({item}) => (
    <RecommendCard item={item} onAdd={handleAddRecommendLocation} />
  );

  const handlePriceTagPress = () => {
    if (remarkBoxes.length < 3) {
      const newBox = {
        id: Date.now(),
        isExpanded: false, // 新建时默认收起
        isEditing: false, // 新建时默认不进入编辑模式
        text: '',
        contentHeight: 60,
      };
      const newRemarks = [...remarkBoxes, newBox];
      setRemarkBoxes(newRemarks);
      notifyParent(
        null,
        newRemarks.map(b => ({id: b.id, text: b.text})),
      );
    }
  };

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
    const newRemarks = remarkBoxes.map(box =>
      box.id === id ? {...box, text} : box,
    );
    setRemarkBoxes(newRemarks);
    notifyParent(
      null,
      newRemarks.map(b => ({id: b.id, text: b.text})),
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
    const newRemarks = remarkBoxes.filter(box => box.id !== id);
    setRemarkBoxes(newRemarks);
    notifyParent(
      null,
      newRemarks.map(b => ({id: b.id, text: b.text})),
    );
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
            onVisibilityChange={visible => {
              setCreatingChecklist(visible);
              notifyParent(null, null, {visible});
            }}
            data={checklistData}
            onChange={newData => {
              setChecklistData(newData);
              notifyParent(null, null, {
                ...newData,
                visible: isCreatingChecklist,
              });
            }}
          />

          {/* 地点 */}
          {displayLocation && (
            <ShowLocation
              visible={isShowLocationVisible}
              onVisibilityChange={setIsShowLocationVisible}
              imgUrl={displayLocation.imgUrl}
              location={displayLocation.location}
              description={displayLocation.description}
              photos={displayLocation.photos}
              index={index} // 使用传入的动态 index
            />
          )}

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
                <Text style={styles.placeholder} numberOfLines={1}>
                  添加地点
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
            <TouchableOpacity
              onPress={() => {
                setCreatingChecklist(true);
                notifyParent(null, null, {visible: true});
              }}>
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
