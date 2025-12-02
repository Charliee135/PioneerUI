import axios from 'axios';

// 高德地图 API 配置
const AMAP_API_KEY = 'b365e15f2e3468f15ad8bc3fe39aa577'; // Web 服务类型 Key
const AMAP_BASE_URL = 'https://restapi.amap.com';
/**
 * 出行方式枚举
 */
export enum TransportMode {
    DRIVING = 'driving', // 驾车
    TRANSIT = 'transit', // 公共交通
  }
  
  /**
   * 路线信息接口
   */
  export interface RouteInfo {
    mode: TransportMode; // 出行方式
    duration: number; // 时长（分钟）
    distance: number; // 距离（米）
    cost?: number; // 费用（元，仅公交有）
  }
  
  /**
   * 驾车路线规划 API 响应接口
   */
  interface DrivingRouteResponse {
    status: string;
    info: string;
    route?: {
      paths?: Array<{
        distance: string; // 距离（米）
        duration: string; // 时长（秒）
      }>;
    };
  }
  
  /**
   * 公交路线规划 API 响应接口
   */
  interface TransitRouteResponse {
    status: string;
    info: string;
    route?: {
      transits?: Array<{
        distance: string; // 距离（米）
        duration: string; // 时长（秒）
        cost: string; // 费用（元）
      }>;
    };
  }
  
  /**
   * 获取驾车路线规划
   * @param origin 起点坐标 "经度,纬度"
   * @param destination 终点坐标 "经度,纬度"
   * @returns Promise<RouteInfo | null>
   */
  export const getDrivingRoute = async (
    origin: string,
    destination: string,
  ): Promise<RouteInfo | null> => {
    try {
      const response = await axios.get<DrivingRouteResponse>(
        `${AMAP_BASE_URL}/v3/direction/driving`,
        {
          params: {
            key: AMAP_API_KEY,
            origin,
            destination,
            extensions: 'base',
          },
        },
      );
  
      if (response.data.status !== '1') {
        console.error('驾车路线规划失败:', response.data.info);
        return null;
      }
  
      const path = response.data.route?.paths?.[0];
      if (!path) {
        return null;
      }
  
      return {
        mode: TransportMode.DRIVING,
        duration: Math.ceil(parseInt(path.duration) / 60), // 转换为分钟
        distance: parseInt(path.distance),
      };
    } catch (error) {
      console.error('获取驾车路线失败:', error);
      return null;
    }
  };
  
  /**
   * 获取公交路线规划
   * @param origin 起点坐标 "经度,纬度"
   * @param destination 终点坐标 "经度,纬度"
   * @param city 城市名称
   * @returns Promise<RouteInfo | null>
   */
  export const getTransitRoute = async (
    origin: string,
    destination: string,
    city: string,
  ): Promise<RouteInfo | null> => {
    try {
      const response = await axios.get<TransitRouteResponse>(
        `${AMAP_BASE_URL}/v3/direction/transit/integrated`,
        {
          params: {
            key: AMAP_API_KEY,
            origin,
            destination,
            city,
            extensions: 'base',
          },
        },
      );
  
      if (response.data.status !== '1') {
        console.error('公交路线规划失败:', response.data.info);
        return null;
      }
  
      const transit = response.data.route?.transits?.[0];
      if (!transit) {
        return null;
      }
  
      return {
        mode: TransportMode.TRANSIT,
        duration: Math.ceil(parseInt(transit.duration) / 60), // 转换为分钟
        distance: parseInt(transit.distance),
        cost: parseFloat(transit.cost),
      };
    } catch (error) {
      console.error('获取公交路线失败:', error);
      return null;
    }
  };
  
  /**
   * 同时获取两种出行方式的路线规划
   * @param origin 起点坐标 "经度,纬度"
   * @param destination 终点坐标 "经度,纬度"
   * @param city 城市名称（用于公交查询）
   * @returns Promise<RouteInfo[]>
   */
  export const getAllRoutes = async (
    origin: string,
    destination: string,
    city: string = '北京',
  ): Promise<RouteInfo[]> => {
    try {
      const [drivingRoute, transitRoute] = await Promise.all([
        getDrivingRoute(origin, destination),
        getTransitRoute(origin, destination, city),
      ]);
  
      const routes: RouteInfo[] = [];
      if (drivingRoute) routes.push(drivingRoute);
      if (transitRoute) routes.push(transitRoute);
  
      return routes;
    } catch (error) {
      console.error('获取路线信息失败:', error);
      return [];
    }
  };
  
  