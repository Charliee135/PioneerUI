import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    paddingBottom: 15,
    marginTop: 8,
  },
  backButton: {
    padding: 4,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 16,
    marginHorizontal: 8,
    paddingHorizontal: 12,
    height: 38,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    padding: 0,
  },
  cameraIcon: {
    marginLeft: 8,
  },
  searchButton: {
    paddingHorizontal: 12,
  },
  searchText: {
    color: '#333',
    fontSize: 14,
  },
  historySection: {
    padding: 16,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'black',
  },
  historyTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
  },
  historyTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
    borderColor: 'grey',
    borderWidth: 0.3,
  },
  historyText: {
    fontSize: 13,
    color: 'black',
  },
  guessSection: {
    marginBottom: 24,
  },
  guessHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  guessTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'black',
  },
  guessWrapper: {
    flexDirection: 'row',
  },
  guessColumn: {
    width: '49%',
  },
  guessRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  guessText: {
    color: 'black',
  },
  guessControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hotHeader: {
    // marginBottom: 12,
  },
  hotIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hotTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    marginLeft: 4,
    color: '#ff4d4f',
    fontStyle: 'italic',
  },
  hotItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    marginBottom: 10,
    marginTop: 10,
  },
  hotItemNumber: {
    width: 24,
    fontSize: 18,
    color: '#999',
    fontWeight: '500',
  },
  hotItemNumberTop: {
    color: '#ff4d4f',
  },
  hotItemText: {
    flex: 1,
    marginRight: 8,
    color: 'black',
  },
  newTag: {
    width: 20,
    height: 20,
    // backgroundColor: '#52c41a',
    backgroundColor: 'orange',
    color: '#fff',
    fontSize: 12,
    borderRadius: 5,
    marginRight: 8,
    textAlign: 'center',
  },
  hotTagWrapper: {
    marginLeft: 5,
  },
  hotTag: {
    width: 20,
    height: 20,
    backgroundColor: '#ff4d4f',
    color: '#fff',
    fontSize: 12,
    borderRadius: 5,
    marginRight: 8,
    textAlign: 'center',
  },
  viewCount: {
    color: '#999',
    fontSize: 13,
  },
});
