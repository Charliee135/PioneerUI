import {Icon} from '@ui-kitten/components';
import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

export const Settings = ({onDelete}): React.ReactElement => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.rowContainer} onPress={onDelete}>
        <Icon name="trash-2-outline" width={25} height={25} />
        <Text style={styles.text}>删除单元</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.rowContainer}>
        <Icon name="copy-outline" width={25} height={25} />
        <Text style={styles.text}>复制单元</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.rowContainer}>
        <Icon name="refresh-outline" width={25} height={25} />
        <Text style={styles.text}>重置单元</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.rowContainer}>
        <Icon name="sync-outline" width={25} height={25} />
        <Text style={styles.text}>清空单元</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    justifyContent: 'space-around',
    // height: height * 0.25,
  },
  rowContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 8,
    marginBottom: 5,
  },
  text: {
    color: 'black',
    fontSize: 16,
    marginLeft: 5,
  },
});
