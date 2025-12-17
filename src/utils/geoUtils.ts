/**
 * 坐标转换工具
 * 用于 GCJ-02 (火星坐标) 与 WGS-84 (国际标准坐标) 之间的转换
 * React Native Maps 使用 WGS-84，而国内地图数据 (如 GeoJSON.cn) 常使用 GCJ-02
 */

const PI = 3.1415926535897932384626;
const A = 6378245.0; // 长半轴
const EE = 0.00669342162296594323; // 偏心率平方

/**
 * 判断是否在国内，不在国内则不需要转换
 */
export const outOfChina = (lng: number, lat: number): boolean => {
  if (lng < 72.004 || lng > 137.8347) {
    return true;
  }
  if (lat < 0.8293 || lat > 55.8271) {
    return true;
  }
  return false;
};

const transformLat = (x: number, y: number): number => {
  let ret =
    -100.0 +
    2.0 * x +
    3.0 * y +
    0.2 * y * y +
    0.1 * x * y +
    0.2 * Math.sqrt(Math.abs(x));
  ret +=
    ((20.0 * Math.sin(6.0 * x * PI) + 20.0 * Math.sin(2.0 * x * PI)) * 2.0) /
    3.0;
  ret +=
    ((20.0 * Math.sin(y * PI) + 40.0 * Math.sin((y / 3.0) * PI)) * 2.0) / 3.0;
  ret +=
    ((160.0 * Math.sin((y / 12.0) * PI) + 320 * Math.sin((y * PI) / 30.0)) *
      2.0) /
    3.0;
  return ret;
};

const transformLon = (x: number, y: number): number => {
  let ret =
    300.0 +
    x +
    2.0 * y +
    0.1 * x * x +
    0.1 * x * y +
    0.1 * Math.sqrt(Math.abs(x));
  ret +=
    ((20.0 * Math.sin(6.0 * x * PI) + 20.0 * Math.sin(2.0 * x * PI)) * 2.0) /
    3.0;
  ret +=
    ((20.0 * Math.sin(x * PI) + 40.0 * Math.sin((x / 3.0) * PI)) * 2.0) / 3.0;
  ret +=
    ((150.0 * Math.sin((x / 12.0) * PI) + 300.0 * Math.sin((x / 30.0) * PI)) *
      2.0) /
    3.0;
  return ret;
};

/**
 * GCJ-02 转换为 WGS-84
 * @param lng GCJ-02 经度
 * @param lat GCJ-02 纬度
 * @returns [lng, lat] WGS-84 坐标
 */
export const gcj02ToWgs84 = (lng: number, lat: number): [number, number] => {
  if (outOfChina(lng, lat)) {
    return [lng, lat];
  }
  let dLat = transformLat(lng - 105.0, lat - 35.0);
  let dLng = transformLon(lng - 105.0, lat - 35.0);
  const radLat = (lat / 180.0) * PI;
  const magic = Math.sin(radLat);
  const sqrtMagic = Math.sqrt(1.0 - EE * magic * magic);
  dLat = (dLat * 180.0) / (((A * (1.0 - EE)) / (magic * sqrtMagic)) * PI);
  dLng = (dLng * 180.0) / ((A / sqrtMagic) * Math.cos(radLat) * PI);
  const mglat = lat + dLat;
  const mglng = lng + dLng;
  return [lng * 2 - mglng, lat * 2 - mglat];
};

/**
 * 处理 GeoJSON 坐标数组，将 GCJ02 转换为 WGS84
 * @param coordinates GeoJSON coordinates array (possibly nested)
 */
export const transformGeoJsonCoords = (coordinates: any[]): any[] => {
  // 处理多边形 [[[lng, lat], ...]] 或 多多边形 [[[[lng, lat], ...]]]
  if (!Array.isArray(coordinates)) return [];

  // Base case: [lng, lat] point
  if (coordinates.length === 2 && typeof coordinates[0] === 'number') {
    const [lng, lat] = coordinates;
    const [wgsLng, wgsLat] = gcj02ToWgs84(lng, lat);
    // React Native Maps Polygon 需要 {latitude, longitude} 对象格式
    return {latitude: wgsLat, longitude: wgsLng} as any;
  }

  // Recursive case
  return coordinates.map(coord => transformGeoJsonCoords(coord));
};

/**
 * 展平 GeoJSON 多边形坐标，使其适应 React Native Maps Polygon
 * RN Maps Polygon 只支持单一多边形（一系列点），如果是 MultiPolygon，需要渲染多个 Polygon 组件
 * 此函数返回一个二维数组，每个元素是一个多边形的坐标点数组
 */
export const flattenCoordinates = (
  coordinates: any[],
): {latitude: number; longitude: number}[][] => {
  const polygons: {latitude: number; longitude: number}[][] = [];

  const traverse = (coords: any) => {
    // 检查是否是坐标点数组的数组 [[lng, lat], [lng, lat], ...] -> 这代表一个 LinearRing
    if (
      Array.isArray(coords) &&
      coords.length > 0 &&
      Array.isArray(coords[0]) &&
      typeof coords[0][0] === 'number'
    ) {
      // 这是一个 Polygon 的 Ring
      // 转换坐标
      const convertedRing = coords.map((pt: number[]) => {
        const [wgsLng, wgsLat] = gcj02ToWgs84(pt[0], pt[1]);
        return {latitude: wgsLat, longitude: wgsLng};
      });
      polygons.push(convertedRing);
      return;
    }

    // 继续递归
    if (Array.isArray(coords)) {
      coords.forEach(sub => traverse(sub));
    }
  };

  traverse(coordinates);
  return polygons;
};
