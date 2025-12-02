import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Animated,
  Dimensions,
  TouchableWithoutFeedback,
} from 'react-native';
import {Plan} from './components/plan';
import {Divider, Icon} from '@ui-kitten/components';
import {Settings} from './components/more-settings';
import {styles} from './agendaStyle';

const {width, height} = Dimensions.get('window');

export const Agenda = ({navigation}): React.ReactElement => {
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [plans, setPlans] = useState([{id: Date.now()}]);
  const [settingVisible, setSettingVisible] = useState(false);
  const [currentPlanId, setCurrentPlanId] = useState<number | null>(null); // 追踪当前操作的plan ID
  const slideAnim = useState(new Animated.Value(height))[0];
  const [backgroundOpacity] = useState(new Animated.Value(0));

  /**
   * 添加新的plan单元
   */
  const handleAddPlan = () => {
    setPlans([...plans, {id: Date.now()}]);
  };

  /**
   * 删除指定的plan单元
   */
  const handleDeletePlan = (id: number) => {
    setPlans(plans.filter(plan => plan.id !== id));
    toggleSetting(null); // 关闭设置弹窗
  };

  /**
   * 切换设置弹窗显示/隐藏
   * @param planId - 当前操作的plan ID，如果为null则关闭弹窗
   */
  const toggleSetting = (planId: number | null) => {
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
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View>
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
            <Text style={styles.bgTitle}>Day 1</Text>
          </View>
          <View style={styles.agendaWrapper}>
            {plans.map(plan => (
              <>
                <Plan
                  key={plan.id}
                  planId={plan.id.toString()}
                  onAdd={handleAddPlan}
                  onDelete={() => handleDeletePlan(plan.id)}
                  onSetting={() => toggleSetting(plan.id)}
                />
                <Divider style={styles.divider} />
              </>
            ))}
          </View>
        </View>
      </ScrollView>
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
          <Settings onDelete={() => handleDeletePlan(currentPlanId!)} />
        </Animated.View>
      )}
    </View>
  );
};
