import React, {useState} from 'react';
import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import {Icon, Input, Divider} from '@ui-kitten/components';
import {AddContent as IAddContent} from './add-content';
import {styles} from '../styles/planStyle';

interface AddListProps {
  visible: boolean;
  onVisibilityChange: (visible: boolean) => void;
}

export const AddList = ({
  visible,
  onVisibilityChange,
}: AddListProps): React.ReactElement | null => {
  const [isEditing, setIsEditing] = useState(false);
  const [listTitle, setListTitle] = useState('添加标题');
  const [items, setItems] = useState([{id: 1, value: ''}]);

  if (!visible) {
    return null;
  }

  /**
   * 删除清单项
   */
  const handleDelete = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  /**
   * 添加清单项
   */
  const handleAddItem = () => {
    setItems([...items, {id: Date.now(), value: ''}]);
  };

  /**
   * 修改清单项内容
   */
  const handleChangeText = (id: number, text: string) => {
    setItems(
      items.map(item => (item.id === id ? {...item, value: text} : item)),
    );
  };

  /**
   * 修改清单标题
   */
  const handleListTitleChange = (text: string) => {
    setListTitle(text);
  };

  /**
   * 删除整个清单
   */
  const handleRemove = () => {
    onVisibilityChange(false);
    setIsEditing(false);
    setListTitle('添加标题');
    setItems([{id: 1, value: ''}]);
  };

  return (
    <TouchableOpacity
      style={[
        styles.createBox,
        {backgroundColor: isEditing ? '#f5f5f5' : 'white'},
        {height: isEditing ? 'auto' : 70},
      ]}
      onPress={() => setIsEditing(!isEditing)}
      activeOpacity={0.7}>
      {isEditing ? (
        <View>
          <Input
            value={listTitle}
            onChangeText={handleListTitleChange}
            style={{
              backgroundColor: 'transparent',
              borderWidth: 0,
              paddingHorizontal: 0,
              paddingVertical: 0,
              marginBottom: 5,
            }}
            textStyle={{
              fontWeight: '700',
              fontSize: 17,
            }}
          />
          <View>
            <FlatList
              data={items}
              keyExtractor={item => item.id.toString()}
              renderItem={({item}) => (
                <IAddContent
                  value={item.value}
                  onChangeText={text => handleChangeText(item.id, text)}
                  onDelete={() => handleDelete(item.id)}
                />
              )}
            />
            <TouchableOpacity onPress={handleAddItem}>
              <Icon
                name="plus-circle-outline"
                width={30}
                height={30}
                fill="#007AFF"
                style={{marginLeft: 4, marginTop: 4}}
              />
            </TouchableOpacity>
          </View>
          <Divider style={{backgroundColor: '#e6e6e6', marginTop: 10}} />
          <View
            style={[
              styles.tipIconWrapper,
              {justifyContent: 'space-between', marginTop: 10},
            ]}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginLeft: 8,
              }}>
              <Icon name="briefcase" width={25} height={25} fill="#707275" />
              <Text
                style={{
                  marginLeft: 5,
                  fontSize: 14,
                  textAlign: 'center',
                  fontWeight: '600',
                }}>
                预制清单
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <TouchableOpacity onPress={handleRemove}>
                <Icon
                  name="trash-2-outline"
                  width={22}
                  height={22}
                  fill="#707275"
                  style={styles.remarkIcon}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setIsEditing(false)}>
                <Icon
                  name="arrow-ios-upward"
                  width={22}
                  height={22}
                  fill="#707275"
                  style={styles.remarkIcon}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ) : (
        <View>
          <Text style={styles.addTitle}>{listTitle}</Text>
          <View style={{flexDirection: 'row'}}>
            <Icon
              name="grid-outline"
              width={23}
              height={23}
              fill="grey"
              style={{marginTop: 2}}
            />
            <Text style={styles.createText}>开始创建清单</Text>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
};
