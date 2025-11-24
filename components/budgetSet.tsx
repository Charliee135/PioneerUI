import {
  Icon,
  IndexPath,
  Input,
  Select,
  SelectItem,
} from '@ui-kitten/components';
import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  TouchableOpacity,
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
const {width} = Dimensions.get('window');

const options = ['Dollar', '人民币', 'Euro'];

export const BudgetSet = ({
  onCancel,
  dayCount,
  onConfirm,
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
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <Text style={styles.title}>Budget</Text>
        <TouchableOpacity onPress={onCancel}>
          <Icon name="close-outline" width={33} height={33} />
        </TouchableOpacity>
      </View>
      <View style={{paddingLeft: 20, paddingRight: 27}}>
        <View style={styles.basic}>
          <Text
            style={{
              fontSize: 20,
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
            <Icon name="people" width={25} height={25} />
            <Text
              style={{
                fontSize: 18,
                fontWeight: '500',
                color: 'black',
                marginLeft: 10,
              }}>
              {totalCount}
            </Text>
          </View>
        </View>
        <View style={{marginTop: 30}}>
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
              <Image source={hotelIcon} style={{width: 25, height: 25}} />
              <Text style={styles.info}>For hotel: 300 / night</Text>
            </View>
            <View style={styles.infoContainer}>
              <Image source={eatIcon} style={{width: 26, height: 26}} />
              <Text style={styles.info}>For eating: 80 / meal</Text>
            </View>
            <View style={styles.infoContainer}>
              <Image source={ticketIcon} style={{width: 25, height: 25}} />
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
        <Text style={{marginTop: 10}}>
          * The final amount spent may deviate slightly from your expected
          budget
        </Text>
        <View style={{alignItems: 'center', marginTop: 270}}>
          <TouchableOpacity
            style={styles.sureContainer}
            onPress={handleConfirm}>
            <Text style={{color: 'white', fontSize: 18, fontWeight: 'bold'}}>
              Confirm
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    height: 770,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 25,
    marginBottom: 15,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginLeft: 153,
    color: 'black',
  },
  basic: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
    marginBottom: 7,
  },
  info: {
    fontSize: 15,
    fontWeight: '400',
    fontStyle: 'italic',
    marginLeft: 10,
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
