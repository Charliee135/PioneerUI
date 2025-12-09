import {Icon} from '@ui-kitten/components';
import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

export const Settings = ({onDelete, onCopy, onClear}): React.ReactElement => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.rowContainer} onPress={onDelete}>
        <Icon name="trash-2-outline" width={25} height={25} />
        <Text style={styles.text}>删除单元</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.rowContainer} onPress={onCopy}>
        <Icon name="copy-outline" width={25} height={25} />
        <Text style={styles.text}>复制单元</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.rowContainer} onPress={onClear}>
        <Icon name="sync-outline" width={25} height={25} />
        <Text style={styles.text}>清空单元</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-around',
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
