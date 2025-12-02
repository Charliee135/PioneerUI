import {
  Icon,
  IndexPath,
  Input,
  Select,
  SelectItem,
} from '@ui-kitten/components';
import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  TouchableOpacity,
  Animated,
  PanResponder,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView,
  Platform,
} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import {PeopleRootState} from '../src/store/type/peopleCountState';
import {DateRangeRootState} from '../src/store/type/dateState';
import {BudgetRootState} from '../src/store/type/budgetState';
import {setCurrency, setBudget} from '../src/store/components/budgetSlice';

const walletIcon = require('../assets/Icon/Wallet.png');
const moneyIcon = require('../assets/Icon/钱.png');
const eatIcon = require('../assets/Icon/Bowl.png');
const ticketIcon = require('../assets/Icon/票据.png');
const hotelIcon = require('../assets/Icon/酒店.png');
const {width, height} = Dimensions.get('window');

// 弹窗高度为屏幕高度的65%
const MODAL_HEIGHT = height * 0.65;

const options = ['Dollar', '人民币', 'Euro'];

export const BudgetSet = ({
  onCancel,
  dayCount,
  onConfirm,
  translateY,
  onSwipeDown,
}): React.ReactElement => {
  const dispatch = useDispatch();
  const totalCount = useSelector(
    (state: PeopleRootState) => state.people.totalCount,
  );
  const selectedRange = useSelector(
    (state: DateRangeRootState) => state.date.selectedRange,
  );
  const selectedCurrency = useSelector(
    (state: BudgetRootState) => state.budget.currency,
  );
  const budgetValue = useSelector(
    (state: BudgetRootState) => state.budget.budget,
  );
  const [selectedIndex, setSelectedIndex] = useState<IndexPath | IndexPath[]>(
    new IndexPath(0),
  );
  const [tempInputValue, setTempInputValue] = useState(budgetValue || '');
  const [tempSelectValue, setTempSelectValue] = useState(
    selectedCurrency || options[0],
  );
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  // 手势处理
  const panY = useRef(new Animated.Value(0)).current;
  // 键盘动画值
  const keyboardOffset = useRef(new Animated.Value(0)).current;

  // 监听键盘事件
  useEffect(() => {
    const keyboardWillShowEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const keyboardWillHideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const keyboardWillShowListener = Keyboard.addListener(
      keyboardWillShowEvent,
      (event) => {
        const keyboardHeight = event.endCoordinates.height;
        setKeyboardHeight(keyboardHeight);
        // 让弹窗向上移动，移动距离为键盘高度减去底部安全距离
        Animated.timing(keyboardOffset, {
          toValue: -keyboardHeight * 0.35, // 向上移动键盘高度的50%，可根据实际情况调整
          duration: Platform.OS === 'ios' ? event.duration : 250,
          useNativeDriver: true,
        }).start();
      },
    );

    const keyboardWillHideListener = Keyboard.addListener(
      keyboardWillHideEvent,
      (event) => {
        setKeyboardHeight(0);
        // 恢复原位
        Animated.timing(keyboardOffset, {
          toValue: 0,
          duration: Platform.OS === 'ios' ? event.duration : 250,
          useNativeDriver: true,
        }).start();
      },
    );

    return () => {
      keyboardWillShowListener.remove();
      keyboardWillHideListener.remove();
    };
  }, [keyboardOffset]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        // 只在向下滑动时响应
        return gestureState.dy > 5;
      },
      onPanResponderMove: (_, gestureState) => {
        // 只允许向下滑动
        if (gestureState.dy > 0) {
          panY.setValue(gestureState.dy);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        // 如果滑动超过弹窗高度的25%，则关闭
        if (gestureState.dy > MODAL_HEIGHT * 0.25) {
          onSwipeDown();
        } else {
          // 否则回弹
          Animated.spring(panY, {
            toValue: 0,
            useNativeDriver: true,
            tension: 40,
            friction: 8,
          }).start();
        }
      },
    }),
  ).current;

  const handleSelect = (index: IndexPath | IndexPath[]) => {
    setSelectedIndex(index);
    if (index instanceof IndexPath) {
      setTempSelectValue(options[index.row]);
    }
  };

  const handleInputChange = nextValue => {
    if (/^\d*\.?\d*$/.test(nextValue)) {
      setTempInputValue(nextValue);
    }
  };

  const handleConfirm = () => {
    onConfirm();
    dispatch(setCurrency(tempSelectValue));
    dispatch(setBudget(tempInputValue));
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      month: 'numeric',
      day: 'numeric',
    });
  };
  return (
    <Animated.View
      style={[
        styles.wrapper,
        {
          transform: [
            {translateY: Animated.add(Animated.add(translateY, panY), keyboardOffset)},
          ],
        },
      ]}
      {...panResponder.panHandlers}>
      {/* 顶部滑动指示器 */}
      <View style={styles.dragIndicatorContainer}>
        <View style={styles.dragIndicator} />
      </View>
      
      <View style={styles.header}>
        <Text style={styles.title}>Budget</Text>
      </View>
      
      <ScrollView
        style={{flex: 1}}
        contentContainerStyle={{flexGrow: 1, paddingLeft: 20, paddingRight: 27}}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={{flex: 1}}>
            <View style={styles.basic}>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: '500',
                  fontStyle: 'italic',
                  color: 'black',
                }}>
                {selectedRange && selectedRange.endDate
                  ? `${formatDate(selectedRange.startDate)} - ${formatDate(
                      selectedRange.endDate,
                    )}`
                  : '—'}{' '}
                ( {dayCount} days )
              </Text>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Icon name="people" width={22} height={22} />
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: '400',
                    color: 'black',
                    marginLeft: 10,
                  }}>
                  {totalCount}
                </Text>
              </View>
            </View>
            
            <View style={{marginTop: 20}}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Icon name="bulb-outline" width={25} height={25} fill="#0076F7" />
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: '500',
                    color: 'black',
                    marginLeft: 10,
                  }}>
                  Suggestion
                </Text>
              </View>
              <View style={{marginTop: 10, marginBottom: 10}}>
                <View style={styles.infoContainer}>
                  <Image source={hotelIcon} style={{width: 22, height: 22}} />
                  <Text style={styles.info}>For hotel: 300 / night</Text>
                </View>
                <View style={styles.infoContainer}>
                  <Image source={eatIcon} style={{width: 23, height: 23}} />
                  <Text style={styles.info}>For eating: 80 / meal</Text>
                </View>
                <View style={styles.infoContainer}>
                  <Image source={ticketIcon} style={{width: 22, height: 22}} />
                  <Text style={styles.info}>For tickets: 100 / attraction</Text>
                </View>
              </View>
              <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <Select
                  style={styles.select}
                  value={tempSelectValue}
                  placeholder="Dollar"
                  selectedIndex={selectedIndex}
                  onSelect={handleSelect}
                  accessoryLeft={
                    <Image source={walletIcon} style={{width: 25, height: 25}} />
                  }>
                  {options.map((item, index) => {
                    return <SelectItem title={item} key={index} />;
                  })}
                </Select>
                <Input
                  keyboardType="numeric"
                  style={styles.input}
                  placeholder="3000"
                  value={tempInputValue}
                  onChangeText={handleInputChange}
                  accessoryLeft={
                    <Image source={moneyIcon} style={{width: 25, height: 25}} />
                  }
                />
              </View>
            </View>
            
            <Text style={{marginTop: 10, fontSize: 12, color: '#666'}}>
              * The final amount spent may deviate slightly from your expected
              budget
            </Text>
            <View style={{alignItems: 'center', marginTop: 40, marginBottom: 20}}>
              <TouchableOpacity
                style={styles.sureContainer}
                onPress={handleConfirm}>
                <Text style={{color: 'white', fontSize: 18, fontWeight: 'bold'}}>
                  Confirm
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </ScrollView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    height: MODAL_HEIGHT,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -3,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  dragIndicatorContainer: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  dragIndicator: {
    width: 40,
    height: 4,
    backgroundColor: '#D1D5DB',
    borderRadius: 2,
  },
  header: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: 'black',
  },
  basic: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
    marginBottom: 3,
  },
  info: {
    fontSize: 14,
    fontWeight: '400',
    fontStyle: 'italic',
    marginLeft: 10,
    color: '#666',
  },
  sureContainer: {
    width: width * 0.9,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: '#007AFF',
  },
  select: {
    marginTop: 20,
    width: '50%',
  },
  input: {
    width: '45%',
    marginTop: 20,
  },
});
