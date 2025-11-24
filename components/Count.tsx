// Count.tsx
import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

// 定义 Count 组件的 Props 类型
interface CountProps {
  number: number;
  setNumber: (value: number) => void;
}

export const Count = ({number, setNumber}: CountProps): React.ReactElement => {
  const handleMinus = () => {
    if (number === 0) {
      return;
    }
    setNumber(number - 1);
  };
  const handlePlus = () => {
    setNumber(number + 1);
  };
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.tool,
          {backgroundColor: number > 0 ? '#e6e6e6' : '#cccccc'},
        ]}
        onPress={handleMinus}
        disabled={number === 0}>
        <Text style={styles.toolText}>—</Text>
      </TouchableOpacity>
      <View style={styles.countContainer}>
        <Text style={styles.count}>{number}</Text>
      </View>
      <TouchableOpacity style={styles.tool} onPress={handlePlus}>
        <Text style={styles.toolText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tool: {
    borderRadius: 30,
    width: 35,
    height: 25,
    backgroundColor: '#e6e6e6',
    marginLeft: 10,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toolText: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  countContainer: {
    borderWidth: 1.5,
    borderColor: '#cccccc',
    width: 60,
    height: 35,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  count: {
    color: 'black',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
