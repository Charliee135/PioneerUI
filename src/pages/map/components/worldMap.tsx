import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, View, Dimensions, ActivityIndicator} from 'react-native';
import MapView, {Polygon, PROVIDER_DEFAULT} from 'react-native-maps';
import {fetchGeoData, getAdcodeByName, GeoData} from '../../../api/index';

const {width, height} = Dimensions.get('window');

interface MapComponentProps {
  selectedCountry: string | null;
  locations: string[];
}

interface HighlightArea {
  key: string;
  data: GeoData;
  isTarget: boolean;
}

export const MapComponent: React.FC<MapComponentProps> = ({
  selectedCountry,
  locations,
}) => {
  const mapRef = useRef<MapView>(null);
  const [geoDataList, setGeoDataList] = useState<HighlightArea[]>([]);
  const [loading, setLoading] = useState(false);

  // 解析位置字符串，获取最精确的匹配 Key
  const getGeoKey = (locationStr: string): string => {
    const parts = locationStr.split('-');
    return parts[parts.length - 1]; // 取最后一部分，如 Jinan
  };

  // 获取当前选中的目标区域 Key
  const targetKey = selectedCountry ? getGeoKey(selectedCountry) : null;

  // 加载 GeoJSON 数据
  useEffect(() => {
    const loadData = async () => {
      // 避免不必要的 loading 闪烁，仅在列表为空或有新 location 时处理
      // 实际优化可以更细致，这里简单处理
      // setLoading(true); // 暂时不显示全屏 loading，以免体验不好，只在后台加载

      const promises = locations.map(async loc => {
        const key = getGeoKey(loc);
        const adcode = getAdcodeByName(key);

        if (!adcode) {
          // 对于国外城市，暂时无法从 GeoJSON.cn 获取，这里可以跳过或使用 Mock
          return null;
        }

        const data = await fetchGeoData(adcode);
        if (data) {
          return {
            key,
            data,
            isTarget: key === targetKey,
          };
        }
        return null;
      });

      const results = await Promise.all(promises);
      const validResults = results.filter(
        (item): item is HighlightArea => item !== null,
      );

      // 更新目标状态
      const finalResults = validResults.map(item => ({
        ...item,
        isTarget: item.key === targetKey,
      }));

      setGeoDataList(finalResults);
      setLoading(false);
    };

    loadData();
  }, [locations, targetKey]);

  // 移动地图视口
  useEffect(() => {
    if (mapRef.current && targetKey) {
      const targetArea = geoDataList.find(item => item.key === targetKey);
      if (targetArea && targetArea.data.center) {
        const adcode = targetArea.data.adcode;
        let delta = 10;
        if (adcode.endsWith('0000')) {
          delta = 10; // 省级
          if (adcode === '100000') delta = 40; // 国家级
        } else {
          delta = 0.6; // 市级，放大 (之前是 1，现在调更小一点以看清轮廓)
        }

        mapRef.current.animateToRegion(
          {
            latitude: targetArea.data.center.latitude,
            longitude: targetArea.data.center.longitude,
            latitudeDelta: delta,
            longitudeDelta: delta,
          },
          1000,
        );
      }
    }
  }, [targetKey, geoDataList]);

  return (
    <View style={styles.container}>
      {loading && (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#00E5FF" />
        </View>
      )}
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_DEFAULT}
        initialRegion={{
          latitude: 35.8617,
          longitude: 104.1954,
          latitudeDelta: 40,
          longitudeDelta: 40,
        }}
        // 设置地图的内边距，让可视区域集中在屏幕上半部分
        // bottom: height * 0.45 对应 ShowMap 中被遮挡的高度
        mapPadding={{top: 0, right: 0, bottom: height * 0.45, left: 0}}
        zoomEnabled={true}
        scrollEnabled={true}
        pitchEnabled={false}
        rotateEnabled={true}
        minZoomLevel={3}
        maxZoomLevel={15}>
        {geoDataList.map(({key, data, isTarget}) =>
          data.polygons.map((coords, index) => (
            <Polygon
              key={`${key}-${index}`}
              coordinates={coords}
              fillColor={
                isTarget
                  ? 'rgba(0, 229, 255, 0.35)'
                  : 'rgba(33, 150, 243, 0.25)'
              }
              strokeColor={
                isTarget ? 'rgba(255, 255, 255, 1)' : 'rgba(100, 255, 218, 0.9)'
              }
              strokeWidth={isTarget ? 2.5 : 1.5}
              zIndex={isTarget ? 2 : 1}
            />
          )),
        )}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    height: height,
    width: width,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  loading: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    zIndex: 99,
  },
});
