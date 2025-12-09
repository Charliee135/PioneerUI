import {Icon} from '@ui-kitten/components';
import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ImageSourcePropType,
  Modal,
  Dimensions,
  ScrollView,
} from 'react-native';
import {styles} from '../styles/locationStyle';

const {width, height} = Dimensions.get('window');

export const ShowLocation = ({
  location,
  description,
  imgUrl,
  photos = [],
  index,
  visible,
  onVisibilityChange,
}: {
  location: string;
  description: string;
  imgUrl: string | ImageSourcePropType;
  photos?: string[];
  index?: number;
  visible: boolean;
  onVisibilityChange: (visible: boolean) => void;
}): React.ReactElement => {
  const [previewVisible, setPreviewVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const imageSource: ImageSourcePropType =
    typeof imgUrl === 'string' ? {uri: imgUrl} : imgUrl;

  // 构造预览图片列表
  const previewImages: (string | ImageSourcePropType)[] =
    photos && photos.length > 0 ? photos : [imgUrl];

  const handleImagePress = () => {
    setPreviewVisible(true);
  };

  const handleScroll = (event: any) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const newIndex = Math.round(contentOffsetX / width);
    setCurrentIndex(newIndex);
  };

  const renderPin = () => (
    <View style={styles.customPinContainer}>
      <Text style={styles.customPinText}>{index}</Text>
    </View>
  );

  return (
    <>
      {visible ? (
        <View style={styles.locationContainer}>
          <View style={styles.locationContent}>
            <View style={styles.locationHeader}>
              {renderPin()}
              <Text style={styles.locationText} numberOfLines={1}>
                {location}
              </Text>
            </View>
            <Text style={styles.locationDescription} numberOfLines={3}>
              {description}
            </Text>
          </View>
          <TouchableOpacity onPress={handleImagePress}>
            <Image
              source={imageSource}
              style={styles.locationImgUrl}
              resizeMode="cover"
            />
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity
          style={styles.locationContainer}
          onPress={() => onVisibilityChange(true)}>
          <View style={styles.locationContent}>
            <View style={styles.locationHeader}>
              {renderPin()}
              <Text style={styles.locationText} numberOfLines={1}>
                {location}
              </Text>
            </View>
          </View>
          <TouchableOpacity onPress={handleImagePress}>
            <Image
              source={imageSource}
              style={styles.locationImgUrl}
              resizeMode="cover"
            />
          </TouchableOpacity>
        </TouchableOpacity>
      )}

      {/* 图片预览 Modal */}
      <Modal visible={previewVisible} transparent={true} animationType="fade">
        <View style={styles.modalContainer}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setPreviewVisible(false)}>
            <Icon name="close" width={30} height={30} fill="white" />
          </TouchableOpacity>

          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}>
            {previewImages.map((img, i) => (
              <View key={i} style={styles.imageWrapper}>
                <Image
                  source={typeof img === 'string' ? {uri: img} : img}
                  style={styles.fullScreenImage}
                  resizeMode="contain"
                />
              </View>
            ))}
          </ScrollView>

          {previewImages.length > 1 && (
            <View style={styles.pagination}>
              <Text style={styles.paginationText}>
                {currentIndex + 1} / {previewImages.length}
              </Text>
            </View>
          )}
        </View>
      </Modal>
    </>
  );
};
