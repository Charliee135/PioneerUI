import {Icon} from '@ui-kitten/components';
import React from 'react';
import {View, Text, Image} from 'react-native';
import {styles} from '../styles/locationStyle';

export const ShowLocation = ({
  location,
}: {
  location: string;
}): React.ReactElement => {
  return (
    <View style={styles.locationContainer}>
      <View style={styles.locationContent}>
        <View style={styles.locationHeader}>
          <Icon name="pin" width={30} height={30} fill="#007AFF" />
          <Text style={styles.locationText} numberOfLines={1}>
            {location}
          </Text>
        </View>
        <Text style={styles.locationDescription} numberOfLines={3}>
          国家体育场，位于北京奥林匹克公园，是2008年北京奥运会的主体育场，并承担了2022年北京冬奥会和冬残奥会的开闭幕式。其独特的外观由钢架交错形成，如树枝编织成的鸟巢，由近91,000个座位构成。鸟巢不仅是标志性建筑，也是中国现代建筑的代表，并且在奥运会后已成为重要的体育和文化活动场所
        </Text>
      </View>
      <Image
        source={require('../../../../../assets/Image/BgImg/WechatIMG3595.jpeg')}
        style={styles.locationImgUrl}
        resizeMode="cover"
      />
    </View>
  );
};
