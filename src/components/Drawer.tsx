import {Divider, Icon} from '@ui-kitten/components';
import React, {useState} from 'react';
import {
  View,
  Text,
  Dimensions,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const {width, height} = Dimensions.get('window');

const data = [
  {
    title: 'Hotel',
    icon: require('../../assets/Icon/office-building.png'),
  },
  {title: 'Restaurant', icon: require('../../assets/Icon/Bowl.png')},
  {title: 'Transportation', icon: require('../../assets/Icon/Bicycle.png')},
];

export const DrawerContainer = ({
  onHotel,
  onRestaurant,
  onTransportation,
}): React.ReactElement => {
  const [selectedTitle, setSelectedTitle] = useState('Beijing');

  const handleItemPress = (title: string): void => {
    setSelectedTitle(title);
    switch (title) {
      case 'Hotel':
        onHotel();
        break;
      case 'Restaurant':
        onRestaurant();
        break;
      case 'Transportation':
        onTransportation();
        break;
      default:
        break;
    }
  };

  return (
    <View style={styles.drawer}>
      <Text style={styles.drawerTitle}>{selectedTitle}</Text>
      {data.map((item, index) => {
        const isSelected = item.title === selectedTitle;
        return (
          <View key={index}>
            <TouchableOpacity onPress={() => handleItemPress(item.title)}>
              <View
                style={[styles.drawerItem, isSelected && styles.selectedItem]}>
                <View style={styles.drawerItemLeft}>
                  <Image
                    source={item.icon}
                    style={[styles.icon, isSelected && styles.selectedIcon]}
                  />
                  <Text
                    style={[
                      styles.itemText,
                      isSelected && styles.selectedText,
                    ]}>
                    {item.title}
                  </Text>
                </View>
                <Icon
                  name="arrowhead-right"
                  width={16}
                  height={16}
                  fill={isSelected ? '#6200ee' : '#8a8a8a'}
                />
              </View>
            </TouchableOpacity>
            <Divider />
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  drawer: {
    width: 280,
    height: height,
    position: 'absolute',
    right: 0,
    top: 0,
    backgroundColor: 'white',
    padding: 16,
  },
  drawerTitle: {
    fontSize: 24,
    fontWeight: '500',
    color: 'black',
    marginBottom: 25,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 5,
    justifyContent: 'space-between',
  },
  selectedItem: {
    backgroundColor: '#f3e8ff',
  },
  drawerItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 25,
    height: 25,
    marginRight: 15,
    tintColor: '#8a8a8a',
  },
  selectedIcon: {
    tintColor: '#6200ee',
  },
  itemText: {
    fontSize: 16,
    color: '#000',
  },
  selectedText: {
    color: '#6200ee',
    fontWeight: '500',
  },
});
