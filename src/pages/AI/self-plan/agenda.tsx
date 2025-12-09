import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
  TouchableWithoutFeedback,
  Alert,
} from 'react-native';
import DraggableFlatList, {
  RenderItemParams,
} from 'react-native-draggable-flatlist';
import {Plan} from './components/plan';
import {Divider, Icon} from '@ui-kitten/components';
import {Settings} from './components/more-settings';
import {styles} from './agendaStyle';
import {useDispatch, useSelector} from 'react-redux';
import {
  setPlanLocation,
  setDayPlans,
  clearPlanLocation,
} from '../../../store/components/planLocationSlice';
import {
  PlanLocation,
  PlanLocationRootState,
} from '../../../store/type/planLocationState';
import {Image} from 'react-native';

const {height} = Dimensions.get('window');

export const Agenda = ({navigation, route}): React.ReactElement => {
  const dispatch = useDispatch();
  const {day} = route.params;
  const [modalVisible, setModalVisible] = useState<boolean>(false);

  // 从 Redux 获取当前天已保存的计划列表
  const savedDayPlans = useSelector(
    (state: PlanLocationRootState) =>
      state.planLocation.dayPlans?.[day.toString()] || [],
  );

  const allPlanLocations = useSelector(
    (state: PlanLocationRootState) => state.planLocation.planLocations,
  );

  // 初始化 plans：如果有保存的记录则使用保存的记录，否则使用默认的一条空记录
  const [plans, setPlans] = useState<{id: string | number; key?: string}[]>(
    () => {
      if (savedDayPlans && savedDayPlans.length > 0) {
        return savedDayPlans.map(id => ({id}));
      }
      return [{id: Date.now()}];
    },
  );

  const [settingVisible, setSettingVisible] = useState(false);
  const [currentPlanId, setCurrentPlanId] = useState<number | string | null>(
    null,
  ); // 追踪当前操作的plan ID
  const slideAnim = useState(new Animated.Value(height))[0];
  const [backgroundOpacity] = useState(new Animated.Value(0));

  // 存储所有计划的地点数据
  const [plansData, setPlansData] = useState<Record<string, PlanLocation>>({});

  /**
   * 切换设置弹窗显示/隐藏
   * @param planId - 当前操作的plan ID，如果为null则关闭弹窗
   */
  const toggleSetting = (planId: number | string | null) => {
    if (settingVisible) {
      // 关闭动画：drawer从0滑到height，backdrop淡出
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: height,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(backgroundOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setSettingVisible(false);
        setCurrentPlanId(null);
      });
    } else {
      setSettingVisible(true);
      setCurrentPlanId(planId);
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(backgroundOpacity, {
          toValue: 0.5,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  };

  /**
   * 添加新的plan单元
   */
  const handleAddPlan = () => {
    setPlans([...plans, {id: Date.now()}]);
  };

  /**
   * 删除指定的plan单元
   */
  const handleDeletePlan = (id: number | string) => {
    setPlans(plans.filter(plan => plan.id !== id));
    // 同时删除暂存数据
    const newData = {...plansData};
    delete newData[id.toString()];
    setPlansData(newData);
    toggleSetting(null);
  };

  /**
   * 处理 Plan 组件数据变化
   */
  const handlePlanChange = (id: string, data: PlanLocation) => {
    setPlansData(prev => ({
      ...prev,
      [id]: data,
    }));
  };

  /**
   * 确认保存
   */
  const handleConfirm = () => {
    // 遍历并保存所有数据到 Redux
    Object.keys(plansData).forEach(key => {
      dispatch(setPlanLocation({planId: key, location: plansData[key]}));
    });

    // 保存当前天的 planId 列表到 Redux
    const planIds = plans.map(p => p.id.toString());
    dispatch(setDayPlans({day: day.toString(), planIds}));

    // navigation.goBack();
    Alert.alert('Success', '保存成功');
  };

  /**
   * 复制单元
   */
  const handleCopyPlan = (id: number | string) => {
    const sourceId = id.toString();
    // 获取源数据：优先用本地未保存的修改，如果没有则用 Redux 中的
    const sourceData = plansData[sourceId] || allPlanLocations[sourceId];

    if (!sourceData) {
      Alert.alert('提示', '当前单元为空，无法复制');
      return;
    }

    const newId = Date.now().toString();
    // 1. 保存到 Redux
    dispatch(setPlanLocation({planId: newId, location: sourceData}));
    // 2. 更新本地 plansData
    setPlansData(prev => ({...prev, [newId]: sourceData}));
    // 3. 插入到当前 Plan 后面
    setPlans(prev => {
      const index = prev.findIndex(p => p.id.toString() === sourceId);
      if (index === -1) return [...prev, {id: newId}];
      const newPlans = [...prev];
      newPlans.splice(index + 1, 0, {id: newId});
      return newPlans;
    });
    toggleSetting(null);
  };

  /**
   * 清空单元：移除所有内容，变为空白
   */
  const handleClearPlan = (id: number | string) => {
    const planId = id.toString();
    // 1. 清空 Redux
    dispatch(clearPlanLocation({planId}));
    // 2. 清空本地 plansData
    const newPlansData = {...plansData};
    delete newPlansData[planId];
    setPlansData(newPlansData);

    toggleSetting(null);
  };

  /**
   * 处理添加到下一个 Plan 的逻辑
   */
  const handleAddToNextPlan = (item: any) => {
    const newId = Date.now().toString();
    const locationData: PlanLocation = {
      name: item.location,
      address: item.description,
      location: {longitude: '0', latitude: '0'}, // 推荐数据通常没有详细坐标，这里占位
      imgUrl:
        typeof item.imgUrl === 'string'
          ? item.imgUrl
          : Image.resolveAssetSource(item.imgUrl).uri,
      photos: [],
    };

    // 1. 保存到 Redux，这样新 Plan 渲染时能自动回显
    dispatch(setPlanLocation({planId: newId, location: locationData}));

    // 2. 更新本地 plansData，确保 Confirm 时数据完整
    setPlansData(prev => ({
      ...prev,
      [newId]: locationData,
    }));

    // 3. 添加新 Plan 到列表
    setPlans(prev => [...prev, {id: newId}]);
  };

  const renderItem = useCallback(
    ({
      item,
      drag,
      isActive,
      getIndex,
    }: RenderItemParams<{id: string | number; key?: string}>) => {
      const index = getIndex();
      return (
        <TouchableOpacity
          onLongPress={drag}
          disabled={isActive}
          delayLongPress={100}
          activeOpacity={1}>
          <View style={{opacity: isActive ? 0.5 : 1}}>
            <Plan
              key={item.key || item.id} // 使用 key 或 id
              planId={item.id.toString()}
              index={(index || 0) + 1}
              onAdd={handleAddPlan}
              onDelete={() => handleDeletePlan(item.id)}
              onSetting={() => toggleSetting(item.id)}
              onChange={data => handlePlanChange(item.id.toString(), data)}
              onAddToNextPlan={handleAddToNextPlan}
            />
            <Divider style={styles.divider} />
          </View>
        </TouchableOpacity>
      );
    },
    [
      plans,
      toggleSetting,
      handleAddPlan,
      handleDeletePlan,
      handlePlanChange,
      handleAddToNextPlan,
    ],
  );

  return (
    <View style={styles.container}>
      {/* 背景 */}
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
          <TouchableOpacity onPress={handleConfirm}>
            <Icon
              name="checkmark-circle-2-outline"
              width={33}
              height={33}
              fill="white"
              style={{marginRight: 15}}
            />
          </TouchableOpacity>
        </View>
        <Text style={styles.bgTitle}>Day {day}</Text>
      </View>

      <View style={styles.agendaWrapper}>
        <DraggableFlatList
          data={plans}
          dragItemOverflow={false}
          showsVerticalScrollIndicator={false}
          onDragEnd={({data}) => setPlans(data)}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
        />
      </View>

      {settingVisible && (
        <TouchableWithoutFeedback onPress={() => toggleSetting(null)}>
          <Animated.View
            style={[styles.background, {opacity: backgroundOpacity}]}
          />
        </TouchableWithoutFeedback>
      )}
      {settingVisible && (
        <Animated.View
          style={[styles.drawer, {transform: [{translateY: slideAnim}]}]}>
          <Settings
            onDelete={() => handleDeletePlan(currentPlanId!)}
            onCopy={() => handleCopyPlan(currentPlanId!)}
            onClear={() => handleClearPlan(currentPlanId!)}
          />
        </Animated.View>
      )}
    </View>
  );
};
