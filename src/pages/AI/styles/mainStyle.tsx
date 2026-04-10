import {Dimensions, StyleSheet} from 'react-native';

const {width, height} = Dimensions.get('window');
const CURTAIN_HEIGHT = height * 0.74;
const PLANE_SIZE = 260;
const PANEL_TOP_OFFSET = height * 0.33;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F8FF',
  },
  backgroundBase: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#F3F8FF',
  },
  curtainContainer: {
    position: 'absolute',
    top: 0,
    alignSelf: 'center',
    width,
    height: CURTAIN_HEIGHT,
    overflow: 'hidden',
    borderBottomLeftRadius: 84,
    borderBottomRightRadius: 84,
    backgroundColor: '#D7E9FF',
  },
  background: {
    flex: 1,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  plane: {
    position: 'absolute',
    top: CURTAIN_HEIGHT - PLANE_SIZE * 0.34,
    left: (width - PLANE_SIZE) / 2,
    width: PLANE_SIZE,
    height: PLANE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
  },
  planeLottie: {
    width: PLANE_SIZE,
    height: PLANE_SIZE,
  },
  panelContainer: {
    position: 'absolute',
    top: PANEL_TOP_OFFSET,
    left: 16,
    right: 16,
    bottom: 10,
  },
  panelScroll: {
    flex: 1,
  },
  panelScrollContent: {
    paddingBottom: 20,
  },
  panelHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  panelEyebrow: {
    color: '#7690B7',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  panelTitle: {
    color: '#1A375D',
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '800',
    marginBottom: 6,
  },
  panelSubtitle: {
    color: '#7690B7',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 4,
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
  },
  infoCard: {
    width: '48.5%',
    minHeight: 164,
    paddingHorizontal: 12,
    paddingTop: 14,
    paddingBottom: 14,
    borderRadius: 24,
    backgroundColor: '#F8FBFF',
    borderWidth: 1,
    borderColor: '#D6E7FF',
    shadowColor: '#4F79B6',
    shadowOffset: {width: 0, height: 10},
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 3,
  },
  infoCardIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E9F4FF',
    marginBottom: 10,
  },
  icon: {
    width: 28,
    height: 28,
  },
  infoCardLabel: {
    color: '#24466E',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 8,
  },
  infoCardControl: {
    minHeight: 48,
    justifyContent: 'center',
  },
  footerCard: {
    marginTop: 10,
    padding: 14,
    borderRadius: 24,
    backgroundColor: '#163867',
    shadowColor: '#234F89',
    shadowOffset: {width: 0, height: 10},
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 4,
  },
  footerTextWrap: {
    marginBottom: 12,
  },
  footerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '800',
    marginBottom: 6,
  },
  footerSubtitle: {
    color: 'rgba(232, 240, 255, 0.84)',
    fontSize: 13,
    lineHeight: 18,
  },
  sureButtonContainer: {
    borderRadius: 18,
    backgroundColor: '#A6D5FF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
  },
  sureButtonText: {
    fontWeight: '800',
    fontSize: 16,
    color: '#133C66',
  },
});
