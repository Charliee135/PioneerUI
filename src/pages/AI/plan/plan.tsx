import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  SafeAreaView,
  ScrollView,
  Button,
} from 'react-native';
import {styles} from '../styles/planStyle';
import {Divider, Icon} from '@ui-kitten/components';
import {AddContent as IAddContent} from './add-content';

const bgImg = require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg');

const recommendData = [
  {
    id: 1,
    imgUrl: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    location: 'Bird Nest',
  },
  {
    id: 2,
    imgUrl: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    location: 'Bird Nest',
  },
  {
    id: 3,
    imgUrl: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    location: 'Bird Nest',
  },
];

const RecommendCard = ({item}): React.ReactElement => {
  return (
    <View style={styles.cardWrapper}>
      <View style={styles.recommendContainer}>
        <Image
          source={item.imgUrl}
          resizeMode="cover"
          style={styles.recommendImg}
        />
        <View style={styles.textContainer}>
          <Text style={styles.locationText} numberOfLines={2}>
            {item.location}
          </Text>
        </View>
        <View style={styles.iconContainer}>
          <Icon name="plus-square-outline" width={28} height={28} fill="grey" />
        </View>
      </View>
    </View>
  );
};

export const Plan = ({onAdd, onDelete, onSetting}): React.ReactElement => {
  const renderItem = ({item}) => <RecommendCard item={item} />;
  const [remarkBoxes, setRemarkBoxes] = useState<
    {id: number; isPressed: boolean}[]
  >([]);
  const [showRecommend, setShowRecommend] = useState<boolean>(true);
  const [isCreatingChecklist, setCreatingChecklist] = useState(false);
  const [isEditingChecklist, setEditingChecklist] = useState(false);
  const [items, setItems] = useState([{id: 1, value: ''}]);

  const handleDelete = id => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleAddItem = () => {
    setItems([...items, {id: Date.now(), value: ''}]);
  };

  const handleChangeText = (id, text) => {
    setItems(
      items.map(item => (item.id === id ? {...item, value: text} : item)),
    );
  };

  const handleIconClick = () => {
    setCreatingChecklist(true);
  };

  const handlePriceTagPress = () => {
    if (remarkBoxes.length < 3) {
      setRemarkBoxes([...remarkBoxes, {id: Date.now(), isPressed: false}]);
    }
  };

  const handleTipPress = (id: number) => {
    setRemarkBoxes(
      remarkBoxes.map(box =>
        box.id === id ? {...box, isPressed: !box.isPressed} : box,
      ),
    );
  };

  const handleRemoveRemarkBox = (id: number) => {
    setRemarkBoxes(remarkBoxes.filter(box => box.id !== id));
  };

  const handleRemoveEditingBox = () => {
    setCreatingChecklist(false);
    setEditingChecklist(false);
  };

  return (
    <SafeAreaView>
      <View style={styles.searchWrapper}>
        <View style={styles.addContainer}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Add location</Text>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity onPress={onSetting}>
                <Icon
                  name="more-horizontal"
                  width={22}
                  height={22}
                  fill="black"
                  style={{marginRight: 20}}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={onAdd}>
                <Icon name="plus" width={22} height={22} fill="black" />
              </TouchableOpacity>
            </View>
          </View>
          {remarkBoxes.map(box => (
            <TouchableOpacity
              key={box.id}
              style={[styles.remarkBox, {height: box.isPressed ? 80 : 60}]}>
              <TouchableOpacity
                style={[
                  styles.tipWrapper,
                  {backgroundColor: box.isPressed ? '#F0F2F5' : 'white'},
                  {height: box.isPressed ? 80 : 60},
                ]}
                onPress={() => handleTipPress(box.id)}>
                <View style={{flexDirection: 'row'}}>
                  <Icon
                    name="edit-2-outline"
                    width={25}
                    height={25}
                    fill="grey"
                  />
                  <Text style={styles.tipText}>在此添加备注</Text>
                </View>
                {box.isPressed && (
                  <View
                    style={[styles.tipIconWrapper, {alignSelf: 'flex-end'}]}>
                    <TouchableOpacity
                      onPress={() => handleRemoveRemarkBox(box.id)}>
                      <Icon
                        name="trash-2-outline"
                        width={22}
                        height={22}
                        fill="#707275"
                        style={styles.remarkIcon}
                      />
                    </TouchableOpacity>
                    <Icon
                      name="arrow-ios-upward"
                      width={22}
                      height={22}
                      fill="grey"
                      style={styles.remarkIcon}
                    />
                  </View>
                )}
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
          {isCreatingChecklist && (
            <TouchableOpacity
              style={[
                styles.createBox,
                {backgroundColor: isEditingChecklist ? '#F0F2F5' : 'white'},
                {height: isEditingChecklist ? 'auto' : 70},
              ]}
              onPress={() => setEditingChecklist(!isEditingChecklist)}>
              {isEditingChecklist ? (
                <View>
                  <Text style={styles.addTitle}>添加标题</Text>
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
                    <Button title="Add Item" onPress={handleAddItem} />
                  </View>
                  <Divider style={{backgroundColor: 'grey', marginTop: 10}} />
                  <View
                    style={[
                      styles.tipIconWrapper,
                      {justifyContent: 'space-between'},
                    ]}>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        marginLeft: 8,
                      }}>
                      <Icon
                        name="briefcase"
                        width={25}
                        height={25}
                        fill="#707275"
                      />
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
                      <TouchableOpacity
                        onPress={() => handleRemoveEditingBox()}>
                        <Icon
                          name="trash-2-outline"
                          width={22}
                          height={22}
                          fill="#707275"
                          style={styles.remarkIcon}
                        />
                      </TouchableOpacity>
                      <Icon
                        name="arrow-ios-upward"
                        width={22}
                        height={22}
                        fill="#707275"
                        style={styles.remarkIcon}
                      />
                    </View>
                  </View>
                </View>
              ) : (
                <View>
                  <Text style={styles.addTitle}>添加标题</Text>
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
          )}

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 15,
            }}>
            <TouchableOpacity>
              <View style={styles.searchContainer}>
                <Icon name="pin" width={20} height={20} fill="#707275" />
                <Text style={styles.placeholder}>Search the location</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={handlePriceTagPress}>
              <Icon
                name="pricetags-outline"
                width={34}
                height={34}
                style={{marginLeft: 15}}
                fill="#707275"
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleIconClick}>
              <Icon
                name="list-outline"
                width={35}
                height={35}
                style={{marginLeft: 15}}
                fill="#707275"
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={styles.locationRecommend}
            onPress={() => setShowRecommend(!showRecommend)}>
            <Icon
              name={
                showRecommend ? 'chevron-down-outline' : 'chevron-right-outline'
              }
              width={20}
              height={20}
              fill="grey"
            />
            <Text style={styles.recommendText}>地点推荐</Text>
          </TouchableOpacity>
          <View>
            {showRecommend && (
              <FlatList
                data={recommendData}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                showsHorizontalScrollIndicator={false}
                horizontal
              />
            )}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
