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
  return (
    <View key={box.id} style={[styles.remarkBox]}>
      <TouchableOpacity
        style={[
          styles.tipWrapper,
          {
            backgroundColor: box.isExpanded ? '#f5f5f5' : 'white',
            minHeight: 60,
            paddingBottom: box.isExpanded ? 40 : 10, // 展开时给底部图标留空间
          },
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
              style={{
                flex: 1,
                backgroundColor: 'transparent',
                borderWidth: 0,
                minHeight: 40,
                marginLeft: 5,
                paddingVertical: 0,
              }}
              textStyle={{
                color: '#000000',
                fontSize: 14,
                marginHorizontal: 0,
                fontFamily: 'System',
              }}
              multiline={true}
              autoFocus={true}
              size="small"
            />
          ) : (
            <Text
              style={[
                styles.tipText,
                {
                  paddingVertical: 10,
                  paddingLeft: 0,
                  marginLeft: 5,
                  flex: 1,
                  fontSize: 14,
                  color: '#000000',
                  fontFamily: 'System',
                },
              ]}
              numberOfLines={box.isExpanded ? 0 : 1}>
              {box.text || '在此添加备注'}
            </Text>
          )}
        </View>
        {box.isExpanded && (
          <View
            style={[
              styles.tipIconWrapper,
              {
                position: 'absolute',
                bottom: 8,
                right: 10,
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
                style={[styles.remarkIcon, {marginRight: 0}]} // 移除最后一个图标的右边距
              />
            </TouchableOpacity>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};
