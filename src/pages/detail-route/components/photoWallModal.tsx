import React, {useState, useMemo} from 'react';
import {
  TouchableOpacity,
  Image,
  Modal,
  View,
  Text,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {Dimensions} from 'react-native';

const {width: screenWidth, height: screenHeight} = Dimensions.get('window');

// 照片墙弹窗组件
export const PhotoWallModal = ({
  visible,
  onClose,
  images,
  title,
}: {
  visible: boolean;
  onClose: () => void;
  images: any[];
  title: string;
}) => {
  const [selectedImage, setSelectedImage] = useState<any>(null);

  // 简单的瀑布流分列逻辑
  const {leftCol, rightCol} = useMemo(() => {
    const left: any[] = [];
    const right: any[] = [];
    images.forEach((img, index) => {
      // 生成一个随机高度比例 (0.8 - 1.4) 模拟横竖图
      // 使用 index 作为种子确保每次渲染一致性（虽然这里简单处理）
      const randomRatio = 0.8 + (index % 5) * 0.15;
      const item = {source: img, ratio: randomRatio};

      if (index % 2 === 0) {
        left.push(item);
      } else {
        right.push(item);
      }
    });
    return {leftCol: left, rightCol: right};
  }, [images]);

  const renderColumnItem = (item: any, index: number) => (
    <TouchableOpacity
      key={index}
      activeOpacity={0.8}
      style={{
        marginBottom: 10,
        borderRadius: 8,
        overflow: 'hidden',
        backgroundColor: '#f0f0f0',
        aspectRatio: 1 / item.ratio, // 反转比例，因为 ratio 是 height/width 还是 width/height? 假设 ratio 是 height/width
      }}
      onPress={() => setSelectedImage(item.source)}>
      <Image
        source={item.source}
        resizeMode="cover"
        style={{width: '100%', height: '100%'}}
      />
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}>
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.6)', // 半透明黑色背景
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        {/* 点击外部关闭 */}
        <TouchableWithoutFeedback onPress={onClose}>
          <View
            style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: 0}}
          />
        </TouchableWithoutFeedback>

        {/* 玻璃窗卡片容器 */}
        <View
          style={{
            width: '90%',
            height: '80%',
            backgroundColor: 'rgba(255,255,255,0.95)',
            borderRadius: 24,
            overflow: 'hidden',
            shadowColor: '#000',
            shadowOffset: {width: 0, height: 10},
            shadowOpacity: 0.3,
            shadowRadius: 20,
            elevation: 10,
          }}>
          {/* Header */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: 20,
              paddingVertical: 15,
              borderBottomWidth: 1,
              borderBottomColor: 'rgba(0,0,0,0.05)',
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Icon
                name="image-outline"
                width={20}
                height={20}
                fill="#333"
                style={{marginRight: 8}}
              />
              <Text style={{fontSize: 18, fontWeight: 'bold', color: '#333'}}>
                {title}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: '#666',
                  marginLeft: 8,
                  marginTop: 2,
                }}>
                ({images.length}张)
              </Text>
            </View>
            <TouchableOpacity
              onPress={onClose}
              style={{
                padding: 6,
                backgroundColor: 'rgba(0,0,0,0.05)',
                borderRadius: 20,
              }}>
              <Icon name="close" width={18} height={18} fill="#666" />
            </TouchableOpacity>
          </View>

          {/* Masonry Layout */}
          <ScrollView
            contentContainerStyle={{padding: 10}}
            showsVerticalScrollIndicator={false}>
            <View style={{flexDirection: 'row'}}>
              {/* 左列 */}
              <View style={{flex: 1, marginRight: 5}}>
                {leftCol.map((item, index) => renderColumnItem(item, index))}
              </View>
              {/* 右列 */}
              <View style={{flex: 1, marginLeft: 5}}>
                {rightCol.map((item, index) => renderColumnItem(item, index))}
              </View>
            </View>
          </ScrollView>
        </View>
      </View>

      {/* Full Screen Preview */}
      <Modal
        visible={!!selectedImage}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setSelectedImage(null)}>
        <TouchableWithoutFeedback onPress={() => setSelectedImage(null)}>
          <View
            style={{
              flex: 1,
              backgroundColor: 'rgba(0,0,0,0.95)',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            {/* 阻止点击图片关闭 */}
            <TouchableWithoutFeedback>
              <View
                style={{
                  width: screenWidth,
                  height: screenHeight,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                {selectedImage && (
                  <Image
                    source={selectedImage}
                    resizeMode="contain"
                    style={{width: '100%', height: '100%'}}
                  />
                )}
              </View>
            </TouchableWithoutFeedback>

            {/* 关闭按钮 */}
            <TouchableOpacity
              style={{
                position: 'absolute',
                top: 50,
                right: 20,
                zIndex: 10,
                padding: 10,
                backgroundColor: 'rgba(0,0,0,0.3)',
                borderRadius: 20,
              }}
              onPress={() => setSelectedImage(null)}>
              <Icon name="close" width={24} height={24} fill="#fff" />
            </TouchableOpacity>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </Modal>
  );
};
