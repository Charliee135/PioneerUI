import React from 'react';
import {Text, View, ImageBackground, TouchableOpacity} from 'react-native';
import {styles} from './styles/themeStyle';
import {Icon} from '@ui-kitten/components';
import {useSelector, useDispatch} from 'react-redux';
import {DayRootState} from '../../store/type/dayState';
import {toggleItem} from '../../store/components/dayItemSlice';

const bgImg = require('../../../assets/Image/BgImg/WechatIMG3598.jpeg');

const data = [
  'Universal Beijing Resort',
  'city-walk',
  'Forbidden City',
  'Summer Palace',
  'Chairman Mao memorial hall',
  'National Museum of China',
  'Beijing National Stadium',
  'Water Cube',
];

const positions = [
  {top: 35, left: 10},
  {top: 70, left: 230},
  {top: 170, left: 100},
  {top: 200, left: 280},
  {top: 270, left: 20},
  {top: 330, left: 180},
  {top: 440, left: 50},
  {top: 500, left: 250},
];

export const Theme = ({navigation, route}): React.ReactElement => {
  const dispatch = useDispatch();
  const cardId = route.params?.cardId;

  const selectedItems = useSelector(
    (state: DayRootState) => state.selectedItems.selectedItems[cardId] || [],
  );

  return (
    <ImageBackground style={styles.bgImg} source={bgImg}>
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
          <Icon
            name="refresh"
            width={33}
            height={33}
            fill="white"
            marginLeft={30}
          />
        </View>
        <View>
          <TouchableOpacity
            style={styles.createButtonContainer}
            onPress={() => navigation.navigate('dayRoute')}>
            <Text style={{color: 'black',}}>Confirm</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.wordsContainer}>
        {data.map((item, index) => {
          const isLongText = item.length >= 15;
          const circleStyle = isLongText
            ? {width: 120, height: 120, borderRadius: 60}
            : {width: 100, height: 100, borderRadius: 50};
          const isSelected = selectedItems.includes(item);
          const position = positions[index];

          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.textContainer,
                circleStyle,
                {position: 'absolute', top: position.top, left: position.left},
              ]}
              onPress={() => dispatch(toggleItem({cardId, item}))}>
              <Text style={[styles.text, isSelected && styles.selectedText]}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ImageBackground>
  );
};
