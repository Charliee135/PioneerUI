import {Dimensions, StyleSheet} from 'react-native';
const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    height: height,
    zIndex: 0,
  },
  mapGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: width,
    height: height * 0.6, // 遮罩高度
  },
  headerSafeArea: {
    zIndex: 10,
    marginTop: height * 0.06,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 8,
    borderRadius: 30,
  },
  userName: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  userBio: {
    color: '#ddd',
    fontSize: 12,
  },
  headerActions: {
    flexDirection: 'row',
  },
  scrollView: {
    // flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  footprintListContainer: {
    paddingLeft: 20,
    marginBottom: 20,
  },
  footprintTitle: {
    color: '#aaa',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
  },
  footprintItem: {
    marginRight: 15,
    alignItems: 'center',
  },
  footprintImage: {
    width: 60,
    height: 60,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  footprintImageSelected: {
    borderColor: '#FFD700',
    borderWidth: 2,
    transform: [{scale: 1.1}],
  },
  footprintText: {
    color: '#888',
    fontSize: 12,
    marginTop: 5,
  },
  footprintTextSelected: {
    color: '#FFD700',
    fontWeight: 'bold',
  },
  mainContent: {
    paddingHorizontal: 20,
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  countryTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: 'white',
    fontStyle: 'italic',
  },
  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  locationText: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  introText: {
    color: '#ccc',
    lineHeight: 24,
    fontSize: 15,
    marginBottom: 20,
  },
  section: {
    marginTop: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 15,
  },
  storyContainer: {
    marginRight: 15,
    width: 140,
  },
  storyImg: {
    width: 140,
    height: 180,
    borderRadius: 15,
    backgroundColor: '#333',
  },
  storyText: {
    color: 'white',
    marginTop: 8,
    fontSize: 14,
    fontWeight: '500',
  },
});
