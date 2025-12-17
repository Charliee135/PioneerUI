// ===== ⚠️ 重要说明 =====
// 本文件是简化的 Mock 数据，仅用于 UI 原型演示。
// 坐标是简单的矩形/多边形，**不是真实的城市边界**。
//
// 🎯 要实现精确的城市边界高亮（如参考截图效果），必须使用真实的 GeoJSON 数据！
//
// 📦 推荐的 GeoJSON 数据获取来源（按推荐顺序）：
//
// 🥇 1. GeoJSON.cn (https://geojson.cn/data) ⭐ 强烈推荐！
//    - 🇨🇳 专为中国地图优化，提供**免费的省、市、县级**精确边界数据
//    - 📦 数据集格式：支持 GeoJSON 和 TopoJSON 两种格式
//    - 💾 包含完整的中国地图数据集（省市县三级，45.76 MB 压缩包）
//    - ✅ 符合国家标准，包含南海九段线等完整领土数据
//    - 🚀 使用步骤：
//         1. 访问 https://geojson.cn/data
//         2. 下载"中国地图数据集"（省、市、县）GeoJSON 或 TopoJSON 格式
//         3. 解压后找到你需要的城市 JSON 文件（如 济南市.json）
//         4. 将 geometry.coordinates 转换为本项目格式（见下方示例）
//
// 2. 阿里云 DataV.GeoAtlas (http://datav.aliyun.com/portal/school/atlas/area_selector)
//    - 🇨🇳 也提供中国省、市、区县的精确边界 GeoJSON 数据
//    - 界面友好，可在线预览和下载单个区域
//
// 3. Natural Earth Data (https://www.naturalearthdata.com/)
//    - 🌍 适合获取世界国家、主要城市的边界数据（英文）
//    - 提供多种精度（10m, 50m, 110m）
//
// 4. GADM (https://gadm.org/)
//    - 🗺️ 提供全球所有国家的行政区划数据（0-5 级）
//    - 数据非常详细，但文件较大，建议按需下载
//
// 🛠️ 辅助工具：
// - Mapshaper (https://mapshaper.org/)
//   在线工具，可以简化 GeoJSON 文件大小（减少顶点数量）
//   推荐：下载完整数据后用此工具压缩 50%-70%，平衡精度和性能
//
// 💡 实际开发建议：
// - 对于中国城市：优先使用 GeoJSON.cn 的数据集，一次性获取所有需要的城市
// - 对于国外：使用 Natural Earth 下载国家级数据，或热门城市的数据
// - 存储结构：assets/geojson/china/cities/*.json, assets/geojson/world/*.json
// - 性能优化：使用动态 import() 按需加载，避免打包体积过大
//
// 📝 数据格式转换示例（GeoJSON.cn → 本项目格式）：
//
// // GeoJSON.cn 原始格式（标准 GeoJSON）：
// {
//   "type": "Feature",
//   "properties": { "name": "济南市" },
//   "geometry": {
//     "type": "Polygon",
//     "coordinates": [[[117.12, 36.65], [117.13, 36.66], ...]]
//   }
// }
//
// // 转换为本项目格式：
// Jinan: {
//   type: 'City',
//   center: { latitude: 36.65, longitude: 117.12, latitudeDelta: 1, longitudeDelta: 1 },
//   coordinates: [[
//     { latitude: 36.65, longitude: 117.12 },  // 注意：GeoJSON 是 [经度, 纬度]，需要调换顺序
//     { latitude: 36.66, longitude: 117.13 },
//     // ... 更多坐标点（通常有几十到上百个）
//   ]]
// }
//
// ========================

export const GEO_DATA: Record<
  string,
  {
    type: 'Country' | 'Province' | 'City'; // 添加层级标识
    coordinates: {latitude: number; longitude: number}[][]; // 改为二维数组以支持 Multipolygon (虽然这里简单演示只用单多边形)
    center: {
      latitude: number;
      longitude: number;
      latitudeDelta: number;
      longitudeDelta: number;
    };
  }
> = {
  // === 国家级 ===
  China: {
    type: 'Country',
    center: {
      latitude: 35.8617,
      longitude: 104.1954,
      latitudeDelta: 40,
      longitudeDelta: 40,
    },
    // 中国轮廓简化
    coordinates: [
      [
        {latitude: 53.55, longitude: 123.27},
        {latitude: 48.96, longitude: 135.0},
        {latitude: 40.0, longitude: 124.3},
        {latitude: 30.0, longitude: 122.0},
        {latitude: 20.0, longitude: 110.3},
        {latitude: 18.2, longitude: 109.5},
        {latitude: 21.5, longitude: 108.0},
        {latitude: 23.5, longitude: 99.0},
        {latitude: 29.5, longitude: 94.0},
        {latitude: 35.0, longitude: 76.0},
        {latitude: 49.0, longitude: 87.0},
        {latitude: 53.55, longitude: 123.27},
      ],
    ],
  },
  USA: {
    type: 'Country',
    center: {
      latitude: 37.0902,
      longitude: -95.7129,
      latitudeDelta: 30,
      longitudeDelta: 30,
    },
    coordinates: [
      [
        {latitude: 49.0, longitude: -125.0},
        {latitude: 49.0, longitude: -67.0},
        {latitude: 25.0, longitude: -67.0},
        {latitude: 25.0, longitude: -125.0},
        {latitude: 49.0, longitude: -125.0},
      ],
    ],
  },

  // === 城市级 (模拟) ===
  // 模拟山东省济南市 (Jinan)
  Jinan: {
    type: 'City',
    center: {
      latitude: 36.65,
      longitude: 117.12,
      latitudeDelta: 1,
      longitudeDelta: 1,
    },
    coordinates: [
      [
        {latitude: 37.0, longitude: 116.5},
        {latitude: 37.0, longitude: 117.7},
        {latitude: 36.2, longitude: 117.7},
        {latitude: 36.2, longitude: 116.5},
        {latitude: 37.0, longitude: 116.5},
      ],
    ],
  },

  // 模拟内蒙古赤峰市 (Chifeng)
  Chifeng: {
    type: 'City',
    center: {
      latitude: 42.26,
      longitude: 118.96,
      latitudeDelta: 2,
      longitudeDelta: 2,
    },
    coordinates: [
      [
        {latitude: 45.0, longitude: 116.5},
        {latitude: 45.0, longitude: 120.5},
        {latitude: 41.5, longitude: 120.5},
        {latitude: 41.0, longitude: 118.0},
        {latitude: 41.5, longitude: 116.5},
        {latitude: 45.0, longitude: 116.5},
      ],
    ],
  },

  // 模拟北京 (Beijing) - 省级/市级
  Beijing: {
    type: 'City',
    center: {
      latitude: 40.1,
      longitude: 116.4,
      latitudeDelta: 2,
      longitudeDelta: 2,
    },
    coordinates: [
      [
        {latitude: 41.0, longitude: 115.4},
        {latitude: 41.0, longitude: 117.5},
        {latitude: 39.4, longitude: 117.5},
        {latitude: 39.4, longitude: 115.4},
        {latitude: 41.0, longitude: 115.4},
      ],
    ],
  },

  // 模拟上海 (Shanghai)
  Shanghai: {
    type: 'City',
    center: {
      latitude: 31.23,
      longitude: 121.47,
      latitudeDelta: 1,
      longitudeDelta: 1,
    },
    coordinates: [
      [
        {latitude: 31.9, longitude: 120.9},
        {latitude: 31.9, longitude: 122.0},
        {latitude: 30.7, longitude: 122.0},
        {latitude: 30.7, longitude: 120.9},
        {latitude: 31.9, longitude: 120.9},
      ],
    ],
  },

  // 模拟浙江 (Zhejiang) - 省级
  Zhejiang: {
    type: 'Province',
    center: {
      latitude: 29.8,
      longitude: 120.5,
      latitudeDelta: 3,
      longitudeDelta: 3,
    },
    coordinates: [
      [
        {latitude: 31.0, longitude: 118.5},
        {latitude: 31.0, longitude: 122.5},
        {latitude: 27.5, longitude: 122.5},
        {latitude: 27.5, longitude: 118.5},
        {latitude: 31.0, longitude: 118.5},
      ],
    ],
  },
};
