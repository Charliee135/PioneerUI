import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Animated,
  Dimensions,
  TouchableWithoutFeedback,
} from 'react-native';
import {Plan} from './plan';
import {styles} from '../styles/agendaStyle';
import {Divider, Icon} from '@ui-kitten/components';
import {Settings} from '../../../../components/moreSettings';

const {width, height} = Dimensions.get('window');

export const Agenda = ({navigation}): React.ReactElement => {
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [plans, setPlans] = useState([{id: Date.now()}]);
  const [settingVisible, setSettingVisible] = useState(false);
  const slideAnim = useState(new Animated.Value(height))[0];
  const [backgroundOpacity] = useState(new Animated.Value(0));

  const handleAddPlan = () => {
    setPlans([...plans, {id: Date.now()}]);
  };

  const handleDeletePlan = id => {
    setPlans(plans.filter(plan => plan.id !== id));
    setSettingVisible(false);
  };

  const toggleSetting = () => {
    if (settingVisible) {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(backgroundOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => setSettingVisible(false));
    } else {
      setSettingVisible(true);
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(backgroundOpacity, {
          toValue: 0.5,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  };
  return (
    <SafeAreaView style={styles.container}>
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
                  onAdd={handleAddPlan}
                  onDelete={() => handleDeletePlan(plan.id)}
                  onSetting={toggleSetting}
                />
                <Divider style={styles.divider} />
              </>
            ))}
          </View>
        </View>
      </ScrollView>
      {settingVisible && (
        <TouchableWithoutFeedback onPress={toggleSetting}>
          <Animated.View
            style={[styles.background, {opacity: backgroundOpacity}]}
          />
        </TouchableWithoutFeedback>
      )}
      {settingVisible && (
        <Animated.View
          style={[styles.drawer, {transform: [{translateY: slideAnim}]}]}>
          <Settings onDelete={handleDeletePlan} />
        </Animated.View>
      )}
    </SafeAreaView>
  );
};
