import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import {Count} from './Count';
import {useDispatch, useSelector} from 'react-redux';
import {PeopleRootState} from '../store/type/peopleCountState';
import {
  setChildrenCount,
  setAdultCount,
  setElderlyCount,
  setEnergyCount,
} from '../store/components/peopleCountSlice';
import {
  PickerModalLayout,
  PickerTrigger,
  pickerPalette,
  usePickerModal,
} from './pickers/PickerShell';

const fillAdult = require('../../assets/Icon/个人.png');
const children = require('../../assets/Icon/bz-children-36-o.png');
const student = require('../../assets/Icon/bz-graduate-36-o.png');
const old = require('../../assets/Icon/bz-aged-36-o.png');
const adult = require('../../assets/Icon/bz-naturalperson-36-o.png');

export const PeopleCount = (): React.ReactElement => {
  const {showModal, slideAnim, fadeAnim, open, close} = usePickerModal();

  const dispatch = useDispatch();
  const childrenCount = useSelector(
    (state: PeopleRootState) => state.people.childrenCount,
  );
  const adultCount = useSelector(
    (state: PeopleRootState) => state.people.adultCount,
  );
  const elderlyCount = useSelector(
    (state: PeopleRootState) => state.people.elderlyCount,
  );
  const energyCount = useSelector(
    (state: PeopleRootState) => state.people.energyCount,
  );
  const totalCount = useSelector(
    (state: PeopleRootState) => state.people.totalCount,
  );
  const displayValue = totalCount > 0 ? `${totalCount} 位出行者` : '添加人数';

  return (
    <>
      <PickerTrigger
        value={displayValue}
        onPress={open}
        placeholder="添加人数"
        accessory={<Image source={fillAdult} style={styles.triggerIcon} />}
      />
      <PickerModalLayout
        showModal={showModal}
        slideAnim={slideAnim}
        fadeAnim={fadeAnim}
        title="出行人数"
        actionLabel="完成"
        onAction={close}
        onClose={close}>
        <View style={styles.contentContainer}>
          <View style={styles.rowCard}>
            <View style={styles.leftContainer}>
              <Image source={children} style={styles.icon} />
              <Text style={styles.itext}>儿童</Text>
            </View>
            <Count
              number={childrenCount}
              setNumber={value => dispatch(setChildrenCount(value))}
            />
          </View>
          <View style={styles.rowCard}>
            <View style={styles.leftContainer}>
              <Image source={adult} style={styles.icon} />
              <Text style={styles.itext}>成人</Text>
            </View>
            <Count
              number={adultCount}
              setNumber={value => dispatch(setAdultCount(value))}
            />
          </View>
          <View style={styles.rowCard}>
            <View style={styles.leftContainer}>
              <Image source={old} style={styles.icon} />
              <Text style={styles.itext}>长者</Text>
            </View>
            <Count
              number={elderlyCount}
              setNumber={value => dispatch(setElderlyCount(value))}
            />
          </View>
          <View style={styles.rowCard}>
            <View style={styles.leftContainer}>
              <Image source={student} style={styles.icon} />
              <Text style={styles.itext}>精力充沛</Text>
            </View>
            <Count
              number={energyCount}
              setNumber={value => dispatch(setEnergyCount(value))}
            />
          </View>
          <View style={styles.alertCard}>
            <Text style={styles.alertText}>
              选择“精力充沛”后，AI 会生成更紧凑、活动更多的行程节奏。
            </Text>
          </View>
        </View>
      </PickerModalLayout>
    </>
  );
};

const styles = StyleSheet.create({
  triggerIcon: {
    width: 18,
    height: 18,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 18,
    paddingBottom: 18,
  },
  rowCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 22,
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D9E8FF',
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 30,
    height: 30,
  },
  itext: {
    fontWeight: '700',
    fontSize: 15,
    color: pickerPalette.textStrong,
    paddingLeft: 10,
  },
  alertCard: {
    marginTop: 6,
    borderRadius: 18,
    padding: 14,
    backgroundColor: '#EAF4FF',
  },
  alertText: {
    color: pickerPalette.textMuted,
    fontSize: 13,
    lineHeight: 18,
  },
});
