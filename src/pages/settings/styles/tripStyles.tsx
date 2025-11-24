import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  tripContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  tripCoverWrapper: {
    borderRadius: 10,
    overflow: 'hidden',
  },
  tripCover: {
    width: width * 0.85,
    height: height * 0.2,
    padding: 15,
    justifyContent: 'space-between',
  },
  choiceWrapper: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingVertical: 30,
  },
  choiceLeft: {
    flexDirection: 'row',
  },
  divider: {
    width: width * 0.95,
    alignSelf: 'center',
  },
  title: {
    color: '#333',
    fontSize: 20,
    fontWeight: '500',
    marginLeft: 20,
  },
  tripRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  location: {
    color: 'white',
    fontSize: 24,
    fontWeight: '500',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  price: {
    color: 'white',
    fontSize: 20,
    fontWeight: '600',
  },
  infoText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
    // textAlign: 'center',
  },
  moreContainer: {
    width: width * 0.8,
    paddingVertical: 8,
    alignItems: 'center',
    backgroundColor: '#e6e6e6',
    alignSelf: 'center',
    borderRadius: 10,
    marginTop: 10,
  },
});
