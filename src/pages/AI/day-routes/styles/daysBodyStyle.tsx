import {StyleSheet, Dimensions} from 'react-native';

const {height} = Dimensions.get('window');

export const daysBodyStyle = StyleSheet.create({
  bodyWrapper: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 5,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 16,
  },
  // 紧凑版行容器 - 用于第一天有 budget 的情况
  rowContainerCompact: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 10,
  },
  bodyContainer: {
    flexDirection: 'row',
    height: height / 25,
    borderColor: 'black',
    borderWidth: 1.5,
    borderRadius: 20,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingRight: 5,
    width: 205,
  },
  vText: {
    fontSize: 14,
    fontWeight: '400',
    marginLeft: 20,
    // color: '#a6a6a6',
  },
  icon: {
    marginLeft: 8,
  },
  localMessage: {
    flexDirection: 'column',
    marginTop: 10,
  },
  ownContainer: {
    justifyContent: 'center',
    height: height / 20,
    backgroundColor: '#e6e6e6',
    borderRadius: 10,
  },
  infoContainer: {
    flexDirection: 'row',
    // flexWrap: 'wrap',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  infoText: {
    marginRight: 5,
  },
});
