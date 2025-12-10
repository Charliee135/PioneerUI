import {Icon} from '@ui-kitten/components';
import React from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import {useSelector} from 'react-redux';
import {StartingPointRootState} from '../../../../store/type/startingPointState';
import {daysBodyStyle} from '../styles/daysBodyStyle';

// 获取货币符号的工具函数
const getCurrencySymbol = (currency: string): string => {
  const currencyMap: {[key: string]: string} = {
    Dollar: '$',
    人民币: '¥',
    Euro: '€',
  };
  return currencyMap[currency] || '$';
};

interface BodyProps {
  navigation: any;
  selectedItem: string[];
  id: string;
  // 可选的 budget 相关 props，当提供时会显示 budget 行
  onBudget?: () => void;
  selectedBudget?: string;
  selectedCurrency?: string;
  day?: number;
}

export const Body = ({
  navigation,
  selectedItem,
  id,
  onBudget,
  selectedBudget,
  selectedCurrency,
  day,
}: BodyProps): React.ReactElement => {
  // 获取当前卡片的起始点信息
  const startingPoint = useSelector(
    (state: StartingPointRootState) =>
      state.startingPoint.startingPoints[id] || null,
  );

  const hasSelectedItem = selectedItem.length > 0;
  const displayText = hasSelectedItem
    ? selectedItem.join(', ')
    : 'Pick your day-item';

  // 判断是否已选择起始点
  const hasStartingPoint = startingPoint !== null;
  const startingPointText = hasStartingPoint
    ? startingPoint.name
    : 'Starting point';

  // 判断是否需要显示 budget 行
  const showBudget = onBudget !== undefined;
  // 第一天因为有 budget 行，需要使用更紧凑的间距
  const rowStyle = showBudget
    ? daysBodyStyle.rowContainerCompact
    : daysBodyStyle.rowContainer;

  return (
    <View style={daysBodyStyle.bodyWrapper}>
      {/* Budget 行 - 仅在第一天显示 */}
      {showBudget && (
        <View style={rowStyle}>
          <View style={[daysBodyStyle.bodyContainer, {width: 235}]}>
            <View style={daysBodyStyle.content}>
              <Icon
                name="shopping-bag-outline"
                width={25}
                height={25}
                fill="black"
              />
              <Text
                style={daysBodyStyle.vText}
                numberOfLines={1}
                ellipsizeMode="tail">
                {selectedBudget
                  ? `Budget: ${getCurrencySymbol(
                      selectedCurrency!,
                    )}${selectedBudget}`
                  : 'Set a budget'}
              </Text>
            </View>
          </View>
          <TouchableOpacity onPress={onBudget}>
            {selectedBudget ? (
              <Icon
                name="checkmark-circle-2"
                width={33}
                height={33}
                fill="#8BE374"
                style={daysBodyStyle.icon}
              />
            ) : (
              <Icon
                name="plus-circle"
                width={33}
                height={33}
                fill="#000000"
                style={daysBodyStyle.icon}
              />
            )}
          </TouchableOpacity>
        </View>
      )}
      {/* 起始点选择行 */}
      <View style={rowStyle}>
        <View style={[daysBodyStyle.bodyContainer, {width: 235}]}>
          <View style={daysBodyStyle.content}>
            <Icon name="map-outline" width={25} height={25} fill="black" />
            <Text
              style={daysBodyStyle.vText}
              numberOfLines={1}
              ellipsizeMode="tail">
              {startingPointText}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('startingPoint', {cardId: id})}>
          {hasStartingPoint ? (
            <Icon
              name="checkmark-circle-2"
              width={33}
              height={33}
              fill="#8BE374"
              style={daysBodyStyle.icon}
            />
          ) : (
            <Icon
              name="plus-circle"
              width={33}
              height={33}
              fill="#000000"
              style={daysBodyStyle.icon}
            />
          )}
        </TouchableOpacity>
      </View>
      {/* 主题选择行 */}
      <View style={rowStyle}>
        <View style={[daysBodyStyle.bodyContainer, {width: 235}]}>
          <View style={daysBodyStyle.content}>
            <Icon
              name="smiling-face-outline"
              width={25}
              height={25}
              fill="black"
            />
            <Text
              style={daysBodyStyle.vText}
              numberOfLines={1}
              ellipsizeMode="tail">
              {displayText}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('Theme', {cardId: id})}>
          {hasSelectedItem ? (
            <Icon
              name="checkmark-circle-2"
              width={33}
              height={33}
              fill="#8BE374"
              style={daysBodyStyle.icon}
            />
          ) : (
            <Icon
              name="plus-circle"
              width={33}
              height={33}
              fill="#000000"
              style={daysBodyStyle.icon}
            />
          )}
        </TouchableOpacity>
      </View>
      {/* 自定义议程行 */}
      <View style={daysBodyStyle.localMessage}>
        <View style={daysBodyStyle.infoContainer}>
          <Text style={daysBodyStyle.infoText}>This is your own plan</Text>
          <Icon name="bulb-outline" width={22} height={22} fill="blue" />
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('plan', {day: day})}>
          <View style={[daysBodyStyle.ownContainer, {width: 280}]}>
            <View style={daysBodyStyle.content}>
              <Icon name="link-2" width={25} height={25} />
              <Text style={daysBodyStyle.vText}>Add your own agenda</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};
