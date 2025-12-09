import React, {useState} from 'react';
import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import {Icon, Input, Divider} from '@ui-kitten/components';
import {AddContent as IAddContent} from './add-content';
import {styles} from '../styles/planStyle';

interface AddListProps {
  visible: boolean;
  onVisibilityChange: (visible: boolean) => void;
  data?: {
    title: string;
    items: {id: number; value: string}[];
  };
  onChange?: (data: {
    title: string;
    items: {id: number; value: string}[];
  }) => void;
}

export const AddList = ({
  visible,
  onVisibilityChange,
  data,
  onChange,
}: AddListProps): React.ReactElement | null => {
  // 使用 props 初始化，如果没有则使用默认值
  const [listTitle, setListTitle] = useState(data?.title || '添加标题');
  const [items, setItems] = useState(data?.items || [{id: 1, value: ''}]);

  // 判断是否有初始数据，如果有则默认展开编辑模式
  const hasInitialData =
    data &&
    (data.title !== '添加标题' ||
      (data.items.length > 0 && data.items.some(i => i.value.trim() !== '')));

  const [isEditing, setIsEditing] = useState(hasInitialData || false);

  // 当 data prop 更新且组件不可见或刚加载时，可能需要同步？
  // 简单起见，我们假设父组件控制 source of truth，这里我们使用 useEffect 同步 data 到 internal state
  // 但要注意避免循环更新。通常如果是受控组件，应该直接用 props。
  React.useEffect(() => {
    if (data) {
      setListTitle(data.title);
      setItems(data.items);

      const hasContent =
        data.title !== '添加标题' ||
        (data.items.length > 0 && data.items.some(i => i.value.trim() !== ''));

      if (hasContent) {
        setIsEditing(true);
      }
    }
  }, [data]);

  // 统一的数据更新通知函数
  const notifyChange = (newTitle: string, newItems: any[]) => {
    if (onChange) {
      onChange({title: newTitle, items: newItems});
    }
  };

  if (!visible) {
    return null;
  }

  /**
   * 删除清单项
   */
  const handleDelete = (id: number) => {
    const newItems = items.filter(item => item.id !== id);
    setItems(newItems);
    notifyChange(listTitle, newItems);
  };

  /**
   * 添加清单项
   */
  const handleAddItem = () => {
    const newItems = [...items, {id: Date.now(), value: ''}];
    setItems(newItems);
    notifyChange(listTitle, newItems);
  };

  /**
   * 修改清单项内容
   */
  const handleChangeText = (id: number, text: string) => {
    const newItems = items.map(item =>
      item.id === id ? {...item, value: text} : item,
    );
    setItems(newItems);
    notifyChange(listTitle, newItems);
  };

  /**
   * 修改清单标题
   */
  const handleListTitleChange = (text: string) => {
    setListTitle(text);
    notifyChange(text, items);
  };

  /**
   * 删除整个清单
   */
  const handleRemove = () => {
    onVisibilityChange(false);
    setIsEditing(false);
    setListTitle('添加标题');
    setItems([{id: 1, value: ''}]);
    // 这里可能需要通知父组件清单被移除了，或者父组件根据 visible 判断
    // 既然父组件有 onVisibilityChange，它可以在那里处理逻辑
    notifyChange('添加标题', [{id: 1, value: ''}]); // 重置数据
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
