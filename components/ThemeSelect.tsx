import React, {useState, useRef, useEffect} from 'react';
import {Select, SelectItem, IndexPath, Icon} from '@ui-kitten/components';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  Image,
  Modal,
  TouchableWithoutFeedback,
  Animated,
  Easing,
} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import {RootState} from '../src/store/type/themePicker';
import {setSelectedText} from '../src/store/components/themePickSlice';

const {height} = Dimensions.get('window');
const themeIcon = require('../assets/Icon/其他服务.png');
const searchIcon = () => {
  return <Icon name="search" style={styles.icon} fill="#8a8a8a" />;
};

export const ThemePicker = (): React.ReactElement => {
  const dispatch = useDispatch();
  const selectedText = useSelector(
    (state: RootState) => state.themePicker.selectedText,
  );

  const options = ['冒险', '休闲', '刺激', '紧凑', '人文', '自然风光'];
  const initialIndexes = Array.isArray(selectedText)
    ? selectedText
        .map(text => new IndexPath(options.indexOf(text)))
        .filter(idx => idx.row !== -1)
    : [];

  const [selectedIndex, setSelectedIndex] = React.useState<
    IndexPath | IndexPath[]
  >(initialIndexes.length > 0 ? initialIndexes : []);

  const [visible, setVisible] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [tempSelectedText, setTempSelectedText] = useState<string[]>(
    Array.isArray(selectedText) ? selectedText : [],
  );

  const slideAnim = useRef(new Animated.Value(height)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setShowModal(true);
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
          easing: Easing.out(Easing.ease),
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: height,
          duration: 250,
          useNativeDriver: true,
          easing: Easing.in(Easing.ease),
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setShowModal(false);
      });
    }
  }, [visible, slideAnim, fadeAnim]);

  const handleThemeModalVisible = () => {
    setVisible(true);
    // Sync temp state with global state when opening
    const currentSelected = Array.isArray(selectedText) ? selectedText : [];
    setTempSelectedText(currentSelected);
    setSelectedIndex(
      currentSelected
        .map(text => new IndexPath(options.indexOf(text)))
        .filter(idx => idx.row !== -1),
    );
  };

  const handleThemeModalUnVisible = () => {
    dispatch(setSelectedText(tempSelectedText));
    setVisible(false);
  };

  const handleSelect = (index: IndexPath | IndexPath[]) => {
    setSelectedIndex(index);
    if (Array.isArray(index)) {
      const selectedOptions = index.map(idx => options[idx.row]);
      setTempSelectedText(selectedOptions);
    } else {
      // Should be array for multi-select, but handling just in case
      setTempSelectedText([options[index.row]]);
    }
  };

  const displayValue =
    Array.isArray(selectedText) && selectedText.length > 0
      ? selectedText.join(', ')
      : '—';

  const tempDisplayValue =
    Array.isArray(tempSelectedText) && tempSelectedText.length > 0
      ? tempSelectedText.join(', ')
      : 'Please make your choice';

  return (
    <>
      <TouchableOpacity
        style={styles.wrapper}
        onPress={handleThemeModalVisible}>
        <View style={[styles.container, {width: 135}]}>
          <View style={styles.content}>
            <Text style={styles.otext} numberOfLines={1} ellipsizeMode="tail">
              {displayValue}
            </Text>
            <Image source={themeIcon} style={{width: 18, height: 18}} />
          </View>
        </View>
      </TouchableOpacity>
      <Modal
        transparent={true}
        visible={showModal}
        onRequestClose={handleThemeModalUnVisible}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={handleThemeModalUnVisible}>
            <Animated.View style={[styles.backdrop, {opacity: fadeAnim}]} />
          </TouchableWithoutFeedback>
          <Animated.View
            style={[
              styles.modalContainer,
              {
                transform: [{translateY: slideAnim}],
              },
            ]}>
            <SafeAreaView style={styles.safeArea}>
              <View style={styles.modalHeader}>
                <Text style={styles.title}>Theme</Text>
                <Text
                  style={styles.sureText}
                  onPress={handleThemeModalUnVisible}>
                  Confirm
                </Text>
              </View>
              <View style={styles.selectContainer}>
                <Text style={styles.label}>Select Themes:</Text>
                {options.map((option, index) => {
                  const isSelected = tempSelectedText.includes(option);
                  return (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.optionButton,
                        isSelected && styles.optionButtonSelected,
                      ]}
                      onPress={() => {
                        let newSelected: string[];
                        if (isSelected) {
                          newSelected = tempSelectedText.filter(
                            t => t !== option,
                          );
                        } else {
                          newSelected = [...tempSelectedText, option];
                        }
                        setTempSelectedText(newSelected);
                      }}>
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
                          fill="#007AFF"
                          style={styles.checkIcon}
                        />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
              <View style={styles.hintContainer}>
                <Text style={styles.hintText}>
                  * Selecting a theme helps AI tailor your journey
                </Text>
              </View>
            </SafeAreaView>
          </Animated.View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  icon: {
    width: 20,
    height: 20,
  },
  select: {
    paddingHorizontal: 20,
    marginTop: 5,
  },
  wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    minHeight: height / 25,
    borderColor: 'black',
    borderWidth: 1.7,
    justifyContent: 'center',
    borderRadius: 20,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingRight: 5, // Added paddingRight to prevent text overlap with icon
  },
  otext: {
    fontWeight: 'bold',
    fontSize: 14,
    maxWidth: 90, // Limit width to force truncation before hitting icon
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 40,
    display: 'flex',
    flexDirection: 'column',
    height: height * 0.6,
  },
  safeArea: {
    flex: 1,
  },
  hintContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  hintText: {
    fontSize: 12,
    color: '#8a8a8a',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 25,
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  sureText: {
    fontSize: 16,
    color: 'black',
    fontWeight: '600',
    marginRight: 10,
  },
  selectContainer: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  label: {
    width: '100%',
    marginBottom: 10,
    color: '#8a8a8a',
    fontSize: 14,
  },
  optionButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginRight: 10,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  optionButtonSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#E3F2FD',
  },
  optionText: {
    fontSize: 14,
    color: '#333',
  },
  optionTextSelected: {
    color: '#007AFF',
    fontWeight: '600',
  },
  checkIcon: {
    width: 16,
    height: 16,
    marginLeft: 6,
  },
});
