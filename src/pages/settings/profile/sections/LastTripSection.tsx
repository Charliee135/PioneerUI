import React from 'react';
import {ImageBackground, Text, TouchableOpacity, View} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {settingsShadow, settingsTheme} from '../../constants/theme';
import {useBooleanToggle} from '../../hooks/useBooleanToggle';
import {recentTrips} from '../constants';
import {styles} from '../../styles/lastTripSectionStyle';

type TripCardProps = {
  item: (typeof recentTrips)[number];
  navigation: any;
};

const TripCard = ({item, navigation}: TripCardProps): React.ReactElement => {
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('detail-route')}
      style={styles.tripCard}>
      <ImageBackground
        source={item.image}
        resizeMode="cover"
        imageStyle={styles.tripImage}
        style={styles.tripImageCover}>
        <View style={styles.tripOverlay}>
          <View>
            <Text style={styles.tripTitle}>{item.title}</Text>
            <Text style={styles.tripMeta}>{item.peopleCount} travelers joined</Text>
          </View>

          <View style={styles.tripFooter}>
            <View style={styles.tripTags}>
              {item.highlights.map(highlight => (
                <View key={highlight} style={styles.tripTag}>
                  <Text style={styles.tripTagText}>{highlight}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.tripPrice}>¥ {item.price}</Text>
          </View>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

export const LastTrip = ({navigation}): React.ReactElement => {
  const expanded = useBooleanToggle(true);
  const previewTrips = expanded.value ? recentTrips.slice(0, 3) : [];

  return (
    <View style={styles.wrapper}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.sectionTitle}>Last trip</Text>
          <Text style={styles.sectionDescription}>
            Recent plans and trip drafts you may want to continue.
          </Text>
        </View>

        <TouchableOpacity onPress={expanded.toggle} style={styles.toggleButton}>
          <Icon
            name={
              expanded.value
                ? 'arrowhead-up-outline'
                : 'arrowhead-down-outline'
            }
            width={20}
            height={20}
            fill={settingsTheme.colors.primary}
          />
        </TouchableOpacity>
      </View>

      {expanded.value ? (
        <>
          {previewTrips.map(item => (
            <TripCard key={item.id} item={item} navigation={navigation} />
          ))}

          {recentTrips.length > previewTrips.length ? (
            <TouchableOpacity style={[styles.moreButton, settingsShadow]}>
              <Icon
                name="more-horizontal-outline"
                width={20}
                height={20}
                fill={settingsTheme.colors.primary}
              />
              <Text style={styles.moreButtonText}>See more saved trips</Text>
            </TouchableOpacity>
          ) : null}
        </>
      ) : null}
    </View>
  );
};
