import React, {RefObject} from 'react';
import {
  Modal,
  TouchableWithoutFeedback,
  Animated,
  View,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  Text,
} from 'react-native';
import {Icon, Input} from '@ui-kitten/components';
import {styles} from '../styles/planStyle';
import {SearchResult} from '../../../../api';

interface SearchModalProps {
  visible: boolean;
  onClose: () => void;
  searchQuery: string;
  onSearchQueryChange: (text: string) => void;
  searchResults: SearchResult[];
  isSearching: boolean;
  onSelectResult: (result: SearchResult) => void;
  slideSearchAnim: Animated.Value;
  searchBackgroundOpacity: Animated.Value;
  inputRef: RefObject<any>;
  onClearSearch: () => void;
}

export const SearchModal = ({
  visible,
  onClose,
  searchQuery,
  onSearchQueryChange,
  searchResults,
  isSearching,
  onSelectResult,
  slideSearchAnim,
  searchBackgroundOpacity,
  inputRef,
  onClearSearch,
}: SearchModalProps): React.ReactElement => {
  /**
   * 渲染搜索结果项
   */
  const renderSearchItem = ({item}: {item: SearchResult}) => (
    <TouchableOpacity
      style={styles.searchResultItem}
      onPress={() => onSelectResult(item)}>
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
    <Modal
      visible={visible}
      transparent={true}
      animationType="none"
      onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View
          style={[
            styles.searchModalBackground,
            {opacity: searchBackgroundOpacity},
          ]}
        />
      </TouchableWithoutFeedback>
      <Animated.View
        style={[
          styles.searchModalContainer,
          {transform: [{translateY: slideSearchAnim}]},
        ]}>
        {/* 顶部滑动指示器 */}
        <View style={styles.dragIndicatorContainer}>
          <View style={styles.dragIndicator} />
        </View>

        {/* 搜索框 */}
        <View style={styles.searchModalHeader}>
          <Text style={styles.searchModalTitle}>搜索地点</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Icon name="close-outline" width={28} height={28} fill="#666" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchInputContainer}>
          <Input
            ref={inputRef}
            placeholder="输入地点名称搜索..."
            value={searchQuery}
            onChangeText={onSearchQueryChange}
            accessoryLeft={
              <Icon name="search-outline" width={24} height={24} fill="#000" />
            }
            accessoryRight={
              isSearching ? (
                <ActivityIndicator size="small" color="#007AFF" />
              ) : searchQuery ? (
                <TouchableOpacity onPress={onClearSearch}>
                  <Icon
                    name="close-circle"
                    width={22}
                    height={22}
                    fill="#999"
                  />
                </TouchableOpacity>
              ) : undefined
            }
            style={styles.searchInput}
            autoFocus={true}
          />
        </View>

        {/* 搜索结果列表 */}
        {searchResults.length > 0 ? (
          <FlatList
            data={searchResults}
            keyExtractor={item => item.id}
            renderItem={renderSearchItem}
            style={styles.searchResultsList}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptySearchContainer}>
            {searchQuery && !isSearching ? (
              <>
                <Icon
                  name="search-outline"
                  width={60}
                  height={60}
                  fill="#ccc"
                />
                <Text style={styles.emptySearchText}>未找到相关地点</Text>
              </>
            ) : !searchQuery ? (
              <>
                <Icon name="pin-outline" width={60} height={60} fill="#ccc" />
                <Text style={styles.emptySearchText}>
                  请输入地点名称开始搜索
                </Text>
              </>
            ) : null}
          </View>
        )}
      </Animated.View>
    </Modal>
  );
};
