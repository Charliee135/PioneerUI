import axios from 'axios';

// 高德地图 API 配置
const AMAP_API_KEY = 'b365e15f2e3468f15ad8bc3fe39aa577'; // Web 服务类型 Key
const AMAP_BASE_URL = 'https://restapi.amap.com';

/**
 * 高德地图 POI 搜索结果接口
 */
export interface AmapPOI {
  id: string;
  name: string;
  address: string;
  location: string; // 格式：经度,纬度
  cityname?: string;
  adname?: string;
  pname?: string;
  type?: string;
  typecode?: string;
  photos?: {title: string; url: string}[];
}

/**
 * 搜索结果接口
 */
export interface SearchResult {
  id: string;
  name: string;
  address: string;
  location: string;
  cityname: string;
  adname: string;
  pname: string;
  type: string;
  photos: string[];
}

/**
 * 高德地图 API 响应接口
 */
interface AmapResponse {
  status: string;
  info: string;
  infocode: string;
  count?: string;
  pois?: AmapPOI[];
}

/**
 * 搜索地点（文本搜索）
 * @param keywords 搜索关键词
 * @param city 城市名称（可选，不传则全国搜索）
 * @returns Promise<SearchResult[]>
 */
export const searchPlace = async (
  keywords: string,
  city?: string,
): Promise<SearchResult[]> => {
  try {
    const response = await axios.get<AmapResponse>(
      `${AMAP_BASE_URL}/v3/place/text`,
      {
        params: {
          key: AMAP_API_KEY,
          keywords,
          city,
          offset: 20, // 返回最多20条结果
          page: 1,
          extensions: 'all', // 返回详细信息（包含图片等）
        },
      },
    );

    // 检查返回状态
    if (response.data.status !== '1') {
      console.error('高德地图 API 错误:', response.data);
      throw new Error(response.data.info || '搜索失败');
    }

    // 如果没有结果，返回空数组
    if (!response.data.pois || response.data.pois.length === 0) {
      return [];
    }

    // 转换数据格式
    return response.data.pois.map(poi => ({
      id: poi.id,
      name: poi.name,
      address: poi.address || poi.name,
      location: poi.location,
      cityname: poi.cityname || '',
      adname: poi.adname || '',
      pname: poi.pname || '',
      type: poi.type || '',
      photos: poi.photos
        ? poi.photos.map(p => p.url.replace(/^http:\/\//, 'https://'))
        : [],
    }));
  } catch (error) {
    console.error('搜索地点失败:', error);
    throw error;
  }
};

/**
 * 将经纬度字符串解析为对象
 * @param location 格式："经度,纬度"
 * @returns {longitude: string, latitude: string}
 */
export const parseLocation = (
  location: string,
): {longitude: string; latitude: string} => {
  const [longitude, latitude] = location.split(',');
  return {longitude, latitude};
};

/**
 * 根据坐标获取地址信息（逆地理编码）
 * @param longitude 经度
 * @param latitude 纬度
 * @returns Promise<any>
 */
export const getAddressByLocation = async (
  longitude: string,
  latitude: string,
): Promise<any> => {
  try {
    const response = await axios.get(`${AMAP_BASE_URL}/v3/geocode/regeo`, {
      params: {
        key: AMAP_API_KEY,
        location: `${longitude},${latitude}`,
        extensions: 'base',
      },
    });

    if (response.data.status !== '1') {
      throw new Error(response.data.info || '获取地址失败');
    }

    return response.data.regeocode;
  } catch (error) {
    console.error('获取地址失败:', error);
    throw error;
  }
};
