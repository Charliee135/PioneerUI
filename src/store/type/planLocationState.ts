/**
 * 自定义计划地点信息类型定义
 */
export interface PlanLocation {
  name: string; // 地点名称
  address: string; // 详细地址
  location: {
    longitude: string; // 经度
    latitude: string; // 纬度
  };
  cityname?: string; // 城市名
  adname?: string; // 区域名
  pname?: string; // 省份名
  imgUrl?: string; // 图片URL
  photos?: string[]; // 图片列表
  remarks?: {id: number; text: string}[]; // 备注列表
  checklist?: {
    title: string;
    items: {id: number; value: string}[];
    visible: boolean;
  }; // 清单数据
}

/**
 * 自定义计划地点状态类型定义
 * 使用 planId 作为 key，每个 Plan 组件都有独立的地点信息
 */
export interface PlanLocationState {
  planLocations: {[planId: string]: PlanLocation};
  dayPlans: {[day: string]: string[]}; // 存储每一天对应的 planId 列表
}

export interface PlanLocationRootState {
  planLocation: PlanLocationState;
}
