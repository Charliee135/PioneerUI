import axios from 'axios';
import {flattenCoordinates} from '../utils/geoUtils';

// 修正：根据最新文档，路径是 https://geojson.cn/api/china/[{version}]/{files}.{dataType}
// 示例：https://geojson.cn/api/china/330000.json
const API_BASE = 'https://geojson.cn/api/china';

// 内存缓存，避免重复请求
const cache: Record<string, any> = {};

export interface GeoData {
  adcode: string;
  name: string;
  polygons: {latitude: number; longitude: number}[][]; // 转换后的多边形数组
  center?: {latitude: number; longitude: number};
}

// 常用城市/省份名称到 Adcode 的硬编码映射 (作为 Meta 接口失败的备选)
export const NAME_TO_ADCODE: Record<string, string> = {
  China: '100000',
  Beijing: '110000',
  Tianjin: '120000',
  Hebei: '130000',
  Shanxi: '140000',
  NeiMenggu: '150000',
  Liaoning: '210000',
  Jilin: '220000',
  Heilongjiang: '230000',
  Shanghai: '310000',
  Jiangsu: '320000',
  Zhejiang: '330000',
  Anhui: '340000',
  Fujian: '350000',
  Jiangxi: '360000',
  Shandong: '370000',
  Henan: '410000',
  Hubei: '420000',
  Hunan: '430000',
  Guangdong: '440000',
  Guangxi: '450000',
  Hainan: '460000',
  Chongqing: '500000',
  Sichuan: '510000',
  Guizhou: '520000',
  Yunnan: '530000',
  Tibet: '540000',
  Shaanxi: '610000', // 陕西
  Gansu: '620000',
  Qinghai: '630000',
  Ningxia: '640000',
  Xinjiang: '650000',
  Taiwan: '710000',
  HongKong: '810000',
  Macau: '820000',

  // 城市级映射示例 (实际应动态查找)
  Jinan: '370100',
  Chifeng: '150400',
};

/**
 * 获取指定区域的 GeoJSON 数据并处理为 React Native Maps 可用的格式
 * @param adcode 行政区划代码 (如 100000, 330000)
 */
export const fetchGeoData = async (adcode: string): Promise<GeoData | null> => {
  if (cache[adcode]) {
    return cache[adcode];
  }

  try {
    // 请求 GeoJSON 数据
    // 默认请求最新版本，不带版本号
    const url = `${API_BASE}/${adcode}.json`;
    console.log(`Fetching GeoJSON from: ${url}`);

    const response = await axios.get(url);
    const geoJson = response.data;

    if (!geoJson || !geoJson.features) {
      console.warn('Invalid GeoJSON format');
      return null;
    }

    // 提取所有多边形
    let allPolygons: {latitude: number; longitude: number}[][] = [];
    let center = {latitude: 35, longitude: 105}; // 默认中心

    // GeoJSON.cn 返回的是 FeatureCollection
    // 如果是省份文件 (如 330000.json)，它包含该省下所有市的 Feature
    // 我们需要把这些 Feature 合并显示，或者只提取需要的区域
    // 如果我们只要高亮"整个省"，我们需要合并所有 features 的 geometry

    // 策略：如果是 Country (100000)，我们可能需要提取特定省
    // 如果是 Province (330000)，所有的 features 加起来就是省的形状

    geoJson.features.forEach((feature: any) => {
      if (feature.geometry) {
        const polys = flattenCoordinates(feature.geometry.coordinates);
        allPolygons.push(...polys);
      }

      // 尝试获取中心点
      if (feature.properties && feature.properties.center) {
        // GeoJSON.cn 属性里的 center 是 [lng, lat]
        center = {
          latitude: feature.properties.center[1],
          longitude: feature.properties.center[0],
        };
      }
    });

    const result: GeoData = {
      adcode,
      name: geoJson.name || adcode,
      polygons: allPolygons,
      center,
    };

    cache[adcode] = result;
    return result;
  } catch (error) {
    console.error(`Error fetching GeoJSON for ${adcode}:`, error);
    return null;
  }
};

/**
 * 根据名称获取 Adcode
 * 优先查表，查不到可以扩展去请求 _meta.json
 */
export const getAdcodeByName = (name: string): string | null => {
  // 简单查表
  // 处理可能的后缀，如 "Beijing" -> "北京市" 映射可能需要模糊匹配
  // 这里先假设输入已经是清洗好的 Key (如 "Beijing", "Jinan")
  return NAME_TO_ADCODE[name] || null;
};
