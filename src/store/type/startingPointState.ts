/**
 * 起始点信息类型定义
 */
export interface StartingPoint {
  name: string; // 地点名称
  address: string; // 详细地址
  location: {
    longitude: string; // 经度
    latitude: string; // 纬度
  };
  cityname?: string; // 城市名
  adname?: string; // 区域名
  pname?: string; // 省份名
}

/**
 * 起始点状态类型定义
 * 使用 cardId 作为 key，每个卡片（每天）都有独立的起始点
 */
export interface StartingPointState {
  startingPoints: {[cardId: string]: StartingPoint};
}

export interface StartingPointRootState {
  startingPoint: StartingPointState;
}

