import {MenuItem, OverflowMenu} from '@ui-kitten/components';
import React, {useState} from 'react';
import {TouchableOpacity} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {styles} from './styles/showMapStyle';

export const continentMapping = {
  // 亚洲国家
  China: 'Asia',
  Japan: 'Asia',
  Korea: 'Asia',
  India: 'Asia',
  Thailand: 'Asia',
  Vietnam: 'Asia',
  Singapore: 'Asia',
  Malaysia: 'Asia',
  Indonesia: 'Asia',

  // 大洋洲国家
  Australia: 'Oceania',
  New_Zealand: 'Oceania',
  Fiji: 'Oceania',

  //北美洲
  America: 'North_America',

  //南美洲
  Mexico: 'South_America',

  //欧洲
  Germany: 'Europe',
  English: 'Europe',
  Italia: 'Europe',

  //非洲
  Namibia: 'Africa',
};

interface ContinentMapProps {
  locations: string[];
  onSelectCountry?: (country: string) => void;
}

interface ContinentMenuItemProps {
  continent: string;
  countries: string[];
  visible: boolean;
  onPress: () => void;
  onSelectCountry: (country: string) => void;
  onBackdropPress: () => void;
}

const IconItem = () => {
  return <Icon name="star" width={18} height={18} fill="grey" />;
};

const ContinentMenuItem: React.FC<ContinentMenuItemProps> = ({
  continent,
  countries,
  visible,
  onPress,
  onSelectCountry,
  onBackdropPress,
}) => {
  return (
    <OverflowMenu
      placement="right start"
      visible={visible}
      anchor={() => <MenuItem title={continent} onPress={onPress} />}
      onBackdropPress={onBackdropPress}>
      {countries.map((country, index) => (
        <MenuItem
          key={index}
          title={country}
          onPress={() => onSelectCountry(country)}
          accessoryLeft={() => <IconItem />}
        />
      ))}
    </OverflowMenu>
  );
};

export const ContinentMap: React.FC<ContinentMapProps> = ({
  locations,
  onSelectCountry,
}) => {
  const [visible, setVisible] = useState(false);
  const [continentVisible, setContinentVisible] = useState<{
    [key: string]: boolean;
  }>({});

  const generateContinentGroups = (locations: string[]) => {
    const groups: {[key: string]: string[]} = {};
    const seen: Set<string> = new Set();

    locations.forEach(location => {
      let country = location.split('-')[0];
      if (seen.has(country)) {
        return;
      }
      seen.add(country);
      const continent = continentMapping[country];
      if (continent) {
        if (!groups[continent]) {
          groups[continent] = [];
        }
        groups[continent].push(country);
      }
    });

    return groups;
  };

  const handleContinentPress = (continent: string) => {
    setContinentVisible(prev => ({
      ...prev,
      [continent]: !prev[continent],
    }));
  };

  const handleCountrySelect = (country: string) => {
    setVisible(false);
    setContinentVisible({});
    onSelectCountry?.(country);
  };

  // 处理任何backdrop点击
  const handleBackdropPress = () => {
    setVisible(false);
    setContinentVisible({});
  };

  // 处理子菜单的backdrop点击
  const handleSubMenuBackdropPress = (continent: string) => {
    setContinentVisible(prev => ({
      ...prev,
      [continent]: false,
    }));
  };

  const Button = () => {
    return (
      <TouchableOpacity onPress={() => setVisible(true)} style={styles.button}>
        <Icon name="globe-2-outline" width={25} height={25} fill="black" />
      </TouchableOpacity>
    );
  };

  const continentGroups = generateContinentGroups(locations);

  return (
    <OverflowMenu
      placement="top start"
      anchor={Button}
      visible={visible}
      backdropStyle={styles.backdrop}
      onBackdropPress={handleBackdropPress}>
      {Object.entries(continentGroups).map(([continent, countries]) => (
        <ContinentMenuItem
          key={continent}
          continent={continent}
          countries={countries}
          visible={continentVisible[continent]}
          onPress={() => handleContinentPress(continent)}
          onSelectCountry={handleCountrySelect}
          onBackdropPress={() => handleSubMenuBackdropPress(continent)}
        />
      ))}
    </OverflowMenu>
  );
};
