import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageSourcePropType,
  FlatList,
  ActivityIndicator,
  Keyboard,
  TouchableOpacity,
} from 'react-native';
import {Input, Icon} from '@ui-kitten/components';
import {searchPlace, SearchResult} from '../api';
import {
  PickerModalLayout,
  PickerTrigger,
  pickerPalette,
  usePickerModal,
} from './pickers/PickerShell';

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
  const {showModal, slideAnim, fadeAnim, open, close} = usePickerModal();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef<any>(null);
  const searchTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleModalVisible = () => {
    open();
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleModalUnVisible = () => {
    close();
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
      <PickerTrigger
        value={text}
        onPress={handleModalVisible}
        placeholder="选择目的地"
        accessory={<Image source={imageUrl} style={styles.triggerIcon} />}
      />
      <PickerModalLayout
        showModal={showModal}
        slideAnim={slideAnim}
        fadeAnim={fadeAnim}
        title="目的地"
        actionLabel="关闭"
        onAction={handleModalUnVisible}
        onClose={handleModalUnVisible}
        keyboardAvoidingEnabled
        keyboardVerticalOffset={18}>
        <View style={styles.contentContainer}>
          <View style={styles.inputContainer}>
            <Input
              ref={inputRef}
              placeholder="搜索城市、景点或地标"
              value={searchQuery}
              onChangeText={handleInputChange}
              accessoryLeft={
                <Icon
                  name="search-outline"
                  width={22}
                  height={22}
                  fill="#7F95B6"
                />
              }
              accessoryRight={
                isSearching ? (
                  <ActivityIndicator size="small" color={pickerPalette.primary} />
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
                      fill="#9CB0CB"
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
              keyboardDismissMode="none"
            />
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>输入关键词开始搜索</Text>
              <Text style={styles.emptyText}>搜索结果会在这里实时出现，点击即可选择。</Text>
            </View>
          )}
        </View>
      </PickerModalLayout>
    </>
  );
};

const styles = StyleSheet.create({
  triggerIcon: {
    width: 18,
    height: 18,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 18,
    paddingBottom: 14,
  },
  inputContainer: {
    marginBottom: 12,
  },
  input: {
    minHeight: 54,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderColor: '#D5E6FF',
  },
  searchResultsList: {
    flex: 1,
  },
  searchResultItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E4EFFC',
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
    color: pickerPalette.textStrong,
    fontWeight: '700',
    marginBottom: 4,
  },
  searchResultAddress: {
    fontSize: 12,
    color: pickerPalette.textMuted,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  emptyTitle: {
    fontSize: 16,
    color: pickerPalette.textStrong,
    fontWeight: '700',
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
    color: pickerPalette.textMuted,
  },
});
