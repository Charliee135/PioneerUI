import React, {useState} from 'react';
import {Icon} from '@ui-kitten/components';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import {RootState} from '../store/type/themePicker';
import {setSelectedText} from '../store/components/themePickSlice';
import {
  PickerModalLayout,
  PickerTrigger,
  pickerPalette,
  usePickerModal,
} from './pickers/PickerShell';
const themeIcon = require('../../assets/Icon/其他服务.png');

export const ThemePicker = (): React.ReactElement => {
  const dispatch = useDispatch();
  const selectedText = useSelector(
    (state: RootState) => state.themePicker.selectedText,
  );

  const options = ['冒险', '休闲', '刺激', '紧凑', '人文', '自然风光'];
  const {showModal, slideAnim, fadeAnim, open, close} = usePickerModal();
  const [tempSelectedText, setTempSelectedText] = useState<string[]>(
    Array.isArray(selectedText) ? selectedText : [],
  );

  const handleThemeModalVisible = () => {
    open();
    const currentSelected = Array.isArray(selectedText) ? selectedText : [];
    setTempSelectedText(currentSelected);
  };

  const handleThemeModalUnVisible = () => {
    dispatch(setSelectedText(tempSelectedText));
    close();
  };

  const toggleOption = (option: string) => {
    setTempSelectedText(current =>
      current.includes(option)
        ? current.filter(item => item !== option)
        : [...current, option],
    );
  };

  const displayValue =
    Array.isArray(selectedText) && selectedText.length > 0
      ? selectedText.join(' · ')
      : '选择主题';

  return (
    <>
      <PickerTrigger
        value={displayValue}
        onPress={handleThemeModalVisible}
        placeholder="选择主题"
        accessory={<Image source={themeIcon} style={styles.triggerIcon} />}
      />
      <PickerModalLayout
        showModal={showModal}
        slideAnim={slideAnim}
        fadeAnim={fadeAnim}
        title="旅行主题"
        actionLabel="应用"
        onAction={handleThemeModalUnVisible}
        onClose={close}>
        <View style={styles.selectContainer}>
          <Text style={styles.label}>为这次旅程选择一种或多种风格偏好。</Text>
          {options.map(option => {
            const isSelected = tempSelectedText.includes(option);
            return (
              <TouchableOpacity
                key={option}
                style={[
                  styles.optionButton,
                  isSelected && styles.optionButtonSelected,
                ]}
                onPress={() => toggleOption(option)}>
                <Text
                  style={[
                    styles.optionText,
                    isSelected && styles.optionTextSelected,
                  ]}>
                  {option}
                </Text>
                {isSelected && (
                  <Icon
                    name="checkmark-circle-2"
                    fill={pickerPalette.primary}
                    style={styles.checkIcon}
                  />
                )}
              </TouchableOpacity>
            );
          })}
          <View style={styles.hintContainer}>
            <Text style={styles.hintText}>
              主题会帮助 AI 调整行程节奏、风景类型和整体氛围。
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
  selectContainer: {
    paddingHorizontal: 18,
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingBottom: 18,
  },
  label: {
    width: '100%',
    marginBottom: 14,
    color: pickerPalette.textMuted,
    fontSize: 14,
  },
  optionButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#D2E5FF',
    marginRight: 10,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  optionButtonSelected: {
    borderColor: pickerPalette.primary,
    backgroundColor: '#EAF4FF',
  },
  optionText: {
    fontSize: 14,
    color: pickerPalette.textStrong,
  },
  optionTextSelected: {
    color: pickerPalette.primary,
    fontWeight: '700',
  },
  checkIcon: {
    width: 16,
    height: 16,
    marginLeft: 6,
  },
  hintContainer: {
    width: '100%',
    marginTop: 8,
    borderRadius: 18,
    padding: 14,
    backgroundColor: '#EAF4FF',
  },
  hintText: {
    fontSize: 13,
    lineHeight: 18,
    color: pickerPalette.textMuted,
  },
});
