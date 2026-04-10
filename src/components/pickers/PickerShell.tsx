import React, {useEffect, useRef, useState} from 'react';
import {
  Animated,
  Dimensions,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {SafeAreaView} from 'react-native-safe-area-context';

const {height} = Dimensions.get('window');

export const pickerPalette = {
  primary: '#5F9DF7',
  primarySoft: '#E8F3FF',
  border: '#CFE2FF',
  textStrong: '#1F3A63',
  textMuted: '#6F87AA',
  backdrop: 'rgba(19, 41, 84, 0.34)',
  surface: '#F8FBFF',
};

export const usePickerModal = () => {
  const [showModal, setShowModal] = useState(false);
  const slideAnim = useRef(new Animated.Value(height)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const open = () => setShowModal(true);
  const close = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: height,
        duration: 260,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start(() => setShowModal(false));
  };

  useEffect(() => {
    if (!showModal) {
      return;
    }

    slideAnim.setValue(height);
    fadeAnim.setValue(0);
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 320,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 260,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, showModal, slideAnim]);

  return {
    showModal,
    slideAnim,
    fadeAnim,
    open,
    close,
  };
};

interface PickerTriggerProps {
  value: string;
  onPress: () => void;
  placeholder?: string;
  accessory?: React.ReactNode;
}

export const PickerTrigger = ({
  value,
  onPress,
  placeholder = '—',
  accessory,
}: PickerTriggerProps): React.ReactElement => {
  const hasValue = Boolean(value && value !== '—');

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      style={styles.triggerButton}>
      <Text
        style={[styles.triggerText, !hasValue && styles.triggerPlaceholder]}
        numberOfLines={1}
        ellipsizeMode="tail">
        {hasValue ? value : placeholder}
      </Text>
      <View style={styles.triggerAccessory}>
        {accessory ?? (
          <Icon
            name="chevron-right-outline"
            width={18}
            height={18}
            fill={pickerPalette.textMuted}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};

interface PickerModalLayoutProps {
  showModal: boolean;
  slideAnim: Animated.Value;
  fadeAnim: Animated.Value;
  title: string;
  actionLabel: string;
  onAction: () => void;
  onClose: () => void;
  children: React.ReactNode;
  keyboardAvoidingEnabled?: boolean;
  keyboardVerticalOffset?: number;
}

export const PickerModalLayout = ({
  showModal,
  slideAnim,
  fadeAnim,
  title,
  actionLabel,
  onAction,
  onClose,
  children,
  keyboardAvoidingEnabled = false,
  keyboardVerticalOffset = 0,
}: PickerModalLayoutProps): React.ReactElement => {
  return (
    <Modal transparent visible={showModal} onRequestClose={onClose}>
      <View style={styles.modalRoot}>
        <TouchableWithoutFeedback onPress={onClose}>
          <Animated.View style={[styles.backdrop, {opacity: fadeAnim}]} />
        </TouchableWithoutFeedback>
        <KeyboardAvoidingView
          enabled={keyboardAvoidingEnabled}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={keyboardVerticalOffset}
          style={styles.keyboardAvoider}>
          <Animated.View
            style={[
              styles.sheet,
              {
                transform: [{translateY: slideAnim}],
              },
            ]}>
            <SafeAreaView style={styles.sheetSafeArea} edges={['bottom']}>
              <View style={styles.handle} />
              <View style={styles.sheetHeader}>
                <Text style={styles.sheetTitle}>{title}</Text>
                <TouchableOpacity activeOpacity={0.86} onPress={onAction}>
                  <Text style={styles.sheetAction}>{actionLabel}</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.sheetContent}>{children}</View>
            </SafeAreaView>
          </Animated.View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  triggerButton: {
    minHeight: 48,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: pickerPalette.border,
    backgroundColor: pickerPalette.primarySoft,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  triggerText: {
    flex: 1,
    color: pickerPalette.textStrong,
    fontSize: 14,
    fontWeight: '700',
  },
  triggerPlaceholder: {
    color: '#8DA5C7',
    fontWeight: '600',
  },
  triggerAccessory: {
    marginLeft: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: pickerPalette.backdrop,
  },
  sheet: {
    backgroundColor: pickerPalette.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    minHeight: height * 0.52,
    maxHeight: height * 0.84,
    overflow: 'hidden',
  },
  keyboardAvoider: {
    justifyContent: 'flex-end',
  },
  sheetSafeArea: {
    flex: 1,
  },
  handle: {
    width: 46,
    height: 5,
    borderRadius: 999,
    backgroundColor: '#C7D7EF',
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 14,
  },
  sheetHeader: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sheetTitle: {
    color: pickerPalette.textStrong,
    fontSize: 20,
    fontWeight: '800',
  },
  sheetAction: {
    color: pickerPalette.primary,
    fontSize: 15,
    fontWeight: '700',
  },
  sheetContent: {
    flex: 1,
  },
});
