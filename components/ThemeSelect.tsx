import React, {useState} from 'react';
import {
  Select,
  SelectItem,
  IndexPath,
  Modal,
  Icon,
} from '@ui-kitten/components';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  Image,
} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import {RootState} from '../src/store/type/themePicker';
import {setSelectedText} from '../src/store/components/themePickSlice';

const {height} = Dimensions.get('window');
const themeIcon = require('../assets/Icon/其他服务.png');
const searchIcon = () => {
  return <Icon name="search" style={styles.icon} fill="#8a8a8a" />;
};

export const ThemePicker = (): React.ReactElement => {
  const dispatch = useDispatch();
  const selectedText = useSelector(
    (state: RootState) => state.themePicker.selectedText,
  );
  const [selectedIndex, setSelectedIndex] = React.useState<
    IndexPath | IndexPath[]
  >(new IndexPath(0));
  const [visible, setVisible] = useState(false);
  const [tempSelectedText, setTempSelectedText] = useState(selectedText);

  const handleThemeModalVisible = () => {
    setVisible(true);
    setTempSelectedText(selectedText);
  };

  const handleThemeModalUnVisible = () => {
    dispatch(setSelectedText(tempSelectedText));
    setVisible(false);
  };

  const options = ['冒险', '休闲', '刺激', '紧凑', '人文', '自然风光'];

  const handleSelect = (index: IndexPath | IndexPath[]) => {
    setSelectedIndex(index);
    if (index instanceof IndexPath) {
      setTempSelectedText(options[index.row]);
    }
  };

  return (
    <>
      <TouchableOpacity
        style={styles.wrapper}
        onPress={handleThemeModalVisible}>
        <View style={[styles.container, {width: 120}]}>
          <View style={styles.content}>
            <Text style={styles.otext}>{selectedText}</Text>
            <Image source={themeIcon} style={{width: 20, height: 20}} />
          </View>
        </View>
      </TouchableOpacity>
      <Modal
        visible={visible}
        backdropStyle={styles.backdrop}
        shouldUseContainer={false}>
        <SafeAreaView>
          <View style={styles.modalHeader}>
            <Text style={styles.title}>Theme</Text>
            <Text style={styles.sureText} onPress={handleThemeModalUnVisible}>
              Confirm
            </Text>
          </View>
          <Select
            status="basic"
            placeholder="Please make your choice"
            style={styles.select}
            selectedIndex={selectedIndex}
            onSelect={handleSelect}
            value={tempSelectedText}
            accessoryLeft={searchIcon}>
            {options.map((option, index) => (
              <SelectItem key={index} title={option} />
            ))}
          </Select>
        </SafeAreaView>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  icon: {
    width: 20,
    height: 20,
  },
  select: {
    paddingHorizontal: 20,
    marginTop: 5,
  },
  wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    minHeight: height / 25,
    borderColor: 'black',
    borderWidth: 2,
    justifyContent: 'center',
    borderRadius: 20,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  otext: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  backdrop: {
    backgroundColor: 'white',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 25,
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'blue',
  },
  sureText: {
    fontSize: 15,
    color: 'black',
    fontWeight: '500',
    marginRight: 10,
  },
});
