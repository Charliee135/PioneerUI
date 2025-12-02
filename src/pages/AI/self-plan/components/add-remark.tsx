import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {Icon, Input} from '@ui-kitten/components';
import {styles} from '../styles/planStyle';

interface RemarkBox {
  id: number;
  isExpanded: boolean;
  isEditing: boolean;
  text: string;
  contentHeight: number;
}

interface RemarkProps {
  box: RemarkBox;
  onPress: (id: number) => void;
  onTextChange: (id: number, text: string) => void;
  onContentSizeChange: (
    id: number,
    event: {nativeEvent: {contentSize: {height: number}}},
  ) => void;
  onRemove: (id: number) => void;
  onCollapse: (id: number) => void;
}

export const Remark = ({
  box,
  onPress,
  onTextChange,
  onContentSizeChange,
  onRemove,
  onCollapse,
}: RemarkProps): React.ReactElement => {
  // 计算当前框的高度
  const boxHeight = box.isExpanded
    ? box.isEditing
      ? box.contentHeight
      : 80
    : 60;

  return (
    <View key={box.id} style={[styles.remarkBox, {height: boxHeight}]}>
      <TouchableOpacity
        style={[
          styles.tipWrapper,
          {backgroundColor: box.isExpanded ? '#F0F2F5' : 'white'},
          {height: boxHeight},
        ]}
        onPress={() => !box.isEditing && onPress(box.id)}
        activeOpacity={0.7}
        disabled={box.isEditing}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: box.isEditing ? 'flex-start' : 'center',
          }}>
          <Icon
            name="edit-2-outline"
            width={25}
            height={25}
            fill="grey"
            style={box.isEditing && {marginTop: 5}}
          />
          {box.isEditing ? (
            <Input
              placeholder="在此添加备注"
              value={box.text}
              onChangeText={text => onTextChange(box.id, text)}
              onContentSizeChange={event => onContentSizeChange(box.id, event)}
              style={styles.remarkInput}
              textStyle={styles.remarkInputText}
              multiline={true}
              autoFocus={true}
              size="small"
            />
          ) : (
            <Text style={styles.tipText} numberOfLines={0}>
              {box.text || '在此添加备注'}
            </Text>
          )}
        </View>
        {box.isExpanded && (
          <View
            style={[
              styles.tipIconWrapper,
              {
                alignSelf: 'flex-end',
                marginTop: box.isEditing ? 10 : 15,
              },
            ]}>
            <TouchableOpacity onPress={() => onRemove(box.id)}>
              <Icon
                name="trash-2-outline"
                width={22}
                height={22}
                fill="#707275"
                style={styles.remarkIcon}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onCollapse(box.id)}>
              <Icon
                name="arrow-ios-upward"
                width={22}
                height={22}
                fill="grey"
                style={styles.remarkIcon}
              />
            </TouchableOpacity>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};
