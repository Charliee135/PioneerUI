import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  FlatList,
} from 'react-native';
import {Input, Icon} from '@ui-kitten/components';

const searchIcon = () => {
  return <Icon name="search" style={styles.icon} fill="#8a8a8a" />;
};
const checkmarkIcon = () => {
  return <Icon name="checkmark" style={styles.icon} fill="#8a8a8a" />;
};

export const SearchInput = ({navigation}): React.ReactElement => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredOptions, setFilteredOptions] = useState<string[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<any>(null);

  const defaultOptions = ['Beijing', 'Shanghai', 'Guangzhou', 'Shenzhen'];

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    });
    return unsubscribe;
  }, [navigation]);

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setFilteredOptions(
      defaultOptions.filter(option =>
        option.toLowerCase().includes(query.toLowerCase()),
      ),
    );
  };

  const handleSearch = () => {
    console.log('Search executed for:', searchQuery);
  };

  const renderOption = ({item}: {item: string}) => (
    <TouchableOpacity
      style={styles.option}
      onPress={() => {
        setSearchQuery(item);
        inputRef.current?.blur();
      }}>
      <Text style={styles.optionText}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <>
      <SafeAreaView style={styles.container}>
        <View style={styles.modalHeader}>
          <Text style={styles.title}>Destination</Text>
          <Text
            style={styles.sureText}
            onPress={() =>
              navigation.navigate('main', {selectedLocation: searchQuery})
            }>
            Confirm
          </Text>
        </View>
        <Input
          ref={inputRef}
          status="basic"
          placeholder="Where you want to go..."
          accessoryLeft={searchIcon}
          accessoryRight={checkmarkIcon}
          style={styles.input}
          value={searchQuery}
          onChangeText={handleSearchChange}
          onSubmitEditing={handleSearch}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {(isFocused || filteredOptions.length > 0) && (
          <FlatList
            data={filteredOptions}
            keyExtractor={item => item}
            renderItem={renderOption}
            style={styles.optionsList}
          />
        )}
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  icon: {
    width: 20,
    height: 20,
  },
  input: {
    paddingHorizontal: 20,
    marginTop: 5,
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
  optionsList: {
    marginTop: 10,
    paddingHorizontal: 20,
  },
  option: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
});

export default SearchInput;
