import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
  ImageSourcePropType,
  Modal,
  TouchableWithoutFeedback,
  Animated,
  Easing,
  SafeAreaView,
  FlatList,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import {Input, Icon} from '@ui-kitten/components';
import {searchPlace, SearchResult} from '../src/api';

const {height} = Dimensions.get('window');

interface PickProps {
  text: string;
  imageUrl: ImageSourcePropType;
  onSelectLocation: (location: string) => void;
}

export const PickContainer: React.FC<PickProps> = ({
  text,
  imageUrl,
  onSelectLocation,
}): React.ReactElement => {
  const [visible, setVisible] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const slideAnim = useRef(new Animated.Value(height)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef<any>(null);
  const searchTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (visible) {
      setShowModal(true);
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
          easing: Easing.out(Easing.ease),
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: height,
          duration: 250,
          useNativeDriver: true,
          easing: Easing.in(Easing.ease),
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setShowModal(false);
      });
    }
  }, [visible, slideAnim, fadeAnim]);

  const handleModalVisible = () => {
    setVisible(true);
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleModalUnVisible = () => {
    setVisible(false);
    Keyboard.dismiss();
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const results = await searchPlace(query);
      setSearchResults(results);
    } catch (error) {
      console.error('Search failed:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleInputChange = (text: string) => {
    setSearchQuery(text);

    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current);
    }

    if (!text.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    searchTimerRef.current = setTimeout(() => {
      handleSearch(text);
    }, 500);
  };

  const handleSelectResult = (result: SearchResult) => {
    onSelectLocation(result.name);
    handleModalUnVisible();
  };

  const renderSearchItem = ({item}: {item: SearchResult}) => (
    <TouchableOpacity
      style={styles.searchResultItem}
      onPress={() => handleSelectResult(item)}>
      <View style={styles.searchResultContent}>
        <Icon name="pin-outline" width={22} height={22} fill="#666" />
        <View style={styles.searchResultTextContainer}>
          <Text style={styles.searchResultName}>{item.name}</Text>
          <Text style={styles.searchResultAddress} numberOfLines={1}>
            {item.address || `${item.pname} ${item.cityname} ${item.adname}`}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <>
      <TouchableOpacity style={styles.wrapper} onPress={handleModalVisible}>
        <View style={[styles.container, {width: 135}]}>
          <View style={styles.content}>
            <Text style={styles.otext} numberOfLines={1} ellipsizeMode="tail">
              {text}
            </Text>
            <Image source={imageUrl} style={{width: 18, height: 18}} />
          </View>
        </View>
      </TouchableOpacity>

      <Modal
        transparent={true}
        visible={showModal}
        onRequestClose={handleModalUnVisible}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={handleModalUnVisible}>
            <Animated.View style={[styles.backdrop, {opacity: fadeAnim}]} />
          </TouchableWithoutFeedback>
          <Animated.View
            style={[
              styles.modalContainer,
              {
                transform: [{translateY: slideAnim}],
              },
            ]}>
            <SafeAreaView style={styles.safeArea}>
              <View style={styles.modalHeader}>
                <Text style={styles.title}>Destination</Text>
                <Text style={styles.sureText} onPress={handleModalUnVisible}>
                  Cancel
                </Text>
              </View>

              <View style={styles.inputContainer}>
                <Input
                  ref={inputRef}
                  placeholder="Where you want to go..."
                  value={searchQuery}
                  onChangeText={handleInputChange}
                  accessoryLeft={
                    <Icon
                      name="search-outline"
                      width={24}
                      height={24}
                      fill="#8a8a8a"
                    />
                  }
                  accessoryRight={
                    isSearching ? (
                      <ActivityIndicator size="small" color="#007AFF" />
                    ) : searchQuery ? (
                      <TouchableOpacity
                        onPress={() => {
                          setSearchQuery('');
                          setSearchResults([]);
                        }}>
                        <Icon
                          name="close-circle"
                          width={20}
                          height={20}
                          fill="#999"
                        />
                      </TouchableOpacity>
                    ) : undefined
                  }
                  style={styles.input}
                />
              </View>

              {searchResults.length > 0 ? (
                <FlatList
                  data={searchResults}
                  keyExtractor={item => item.id}
                  renderItem={renderSearchItem}
                  style={styles.searchResultsList}
                  keyboardShouldPersistTaps="handled"
                />
              ) : (
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyText}>
                    Type to search for locations
                  </Text>
                </View>
              )}
            </SafeAreaView>
          </Animated.View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    height: height / 25,
    borderColor: 'black',
    borderWidth: 1.7,
    justifyContent: 'center',
    borderRadius: 20,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingRight: 5,
  },
  otext: {
    fontWeight: 'bold',
    fontSize: 14,
    maxWidth: 90,
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 20,
    display: 'flex',
    flexDirection: 'column',
    height: height * 0.6,
  },
  safeArea: {
    flex: 1,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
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
    color: '#007AFF',
  },
  sureText: {
    fontSize: 16,
    color: '#8a8a8a',
    fontWeight: '600',
    marginRight: 10,
  },
  inputContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  input: {
    borderRadius: 8,
  },
  searchResultsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  searchResultItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  searchResultContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchResultTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  searchResultName: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    marginBottom: 4,
  },
  searchResultAddress: {
    fontSize: 12,
    color: '#999',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.5,
  },
  emptyText: {
    fontSize: 16,
    color: '#ccc',
  },
});
