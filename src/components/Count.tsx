import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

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
        style={[styles.tool, number === 0 && styles.toolDisabled]}
        onPress={handleMinus}
        disabled={number === 0}>
        <Text style={[styles.toolText, number === 0 && styles.toolTextDisabled]}>
          —
        </Text>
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
    borderRadius: 16,
    width: 34,
    height: 34,
    backgroundColor: '#E7F2FF',
    borderWidth: 1,
    borderColor: '#CDE0FF',
    marginHorizontal: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toolDisabled: {
    backgroundColor: '#F0F4FA',
    borderColor: '#E1E8F4',
  },
  toolText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#3A6CB7',
  },
  toolTextDisabled: {
    color: '#A7B6CC',
  },
  countContainer: {
    borderWidth: 1,
    borderColor: '#D1E3FF',
    width: 64,
    height: 38,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  count: {
    color: '#1E3B63',
    fontSize: 18,
    fontWeight: '800',
  },
});
