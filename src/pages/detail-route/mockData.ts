import {RouteInfo} from '../../api';

// 地点类型枚举
export enum LocationType {
  STARTING_POINT = 'STARTING_POINT', // 起点/酒店
  ATTRACTION = 'ATTRACTION', // 景点
  DINING = 'DINING', // 餐饮
  PHOTO_SPOT = 'PHOTO_SPOT', // 打卡点
}

export interface Location {
  id: string;
  name: string;
  coordinate: {latitude: number; longitude: number};
  description: string;
  image: any;
  type?: LocationType;
  routes?: RouteInfo[];
  // 餐饮字段
  rating?: number;
  price?: number;
  recommendations?: string[];
  // 打卡点字段
  gallery?: any[];
  // 起点字段
  departureTime?: string;
  // 景点字段
  remarks?: {id: number; text: string};
  checklist?: {
    title: string;
    items: {id: number; value: string}[];
  };
}

export interface Trip {
  day: number;
  date: string;
  title: string;
  color: string;
  weather: {
    temp: string;
    tips: string;
    icon: string;
  };
  locations: Location[];
}

export const MOCK_TRIPS: Trip[] = [
  {
    day: 1,
    date: '10/24',
    title: '历史文化之旅',
    color: '#4A90E2', // 蓝色
    weather: {
      temp: '14℃~20℃',
      tips: '微风不燥，适合逛故宫 🏯',
      icon: 'sun-outline',
    },
    locations: [
      {
        id: '1-0',
        name: '王府井希尔顿酒店',
        coordinate: {latitude: 39.916853, longitude: 116.411442},
        description: '行程起点，位于市中心，交通便利',
        image: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
        type: LocationType.STARTING_POINT,
        departureTime: '09:00',
      },
      {
        id: '1-1',
        name: '故宫博物院',
        coordinate: {latitude: 39.918058, longitude: 116.397026},
        description: '中国最大的古代文化艺术博物馆',
        image: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
        type: LocationType.ATTRACTION,
        remarks: {
          id: 1,
          text: '故宫博物院是世界上最大的古代文化艺术博物馆之一',
        },
        checklist: {
          title: '故宫博物院打卡清单',
          items: [
            {id: 1, value: '雨伞'},
            {id: 2, value: '充电宝'},
            {id: 3, value: '防晒霜'},
            {id: 4, value: '身份证'},
            {id: 5, value: '记得提前预定餐厅！！！！！！'},
          ],
        },
      },
      {
        id: '1-1-food',
        name: '四季民福烤鸭店',
        coordinate: {latitude: 39.923184, longitude: 116.402431},
        description: '故宫景观位，品尝地道北京烤鸭',
        image: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
        type: LocationType.DINING,
        rating: 4.9,
        price: 168,
        recommendations: ['特选酥香嫩烤鸭', '贝勒爷烤肉', '巧拌豆苗'],
      },
      {
        id: '1-2',
        name: '景山公园',
        coordinate: {latitude: 39.928253, longitude: 116.395429},
        description: '位于故宫北面，可俯瞰故宫全景',
        image: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
        type: LocationType.ATTRACTION,
        remarks: {
          id: 1,
          text: '故宫博物院是世界上最大的古代文化艺术博物馆之一',
        },
        checklist: {
          title: '故宫博物院打卡清单',
          items: [
            {id: 1, value: '雨伞'},
            {id: 2, value: '充电宝'},
            {id: 3, value: '防晒霜'},
            {id: 4, value: '身份证'},
            {id: 5, value: '记得提前预定餐厅！！！！！！'},
          ],
        },
      },
      {
        id: '1-3',
        name: '北海公园',
        coordinate: {latitude: 39.925449, longitude: 116.388653},
        description: '中国现存最古老、最完整、最具综合性和代表性的皇家园林之一',
        image: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
        type: LocationType.ATTRACTION,
        remarks: {
          id: 1,
          text: '故宫博物院是世界上最大的古代文化艺术博物馆之一',
        },
        checklist: {
          title: '故宫博物院打卡清单',
          items: [
            {id: 1, value: '雨伞'},
            {id: 2, value: '充电宝'},
            {id: 3, value: '防晒霜'},
            {id: 4, value: '身份证'},
            {id: 5, value: '记得提前预定餐厅！！！！！！'},
          ],
        },
      },
    ],
  },
  {
    day: 2,
    date: '10/25',
    title: '现代都市之旅',
    color: '#E74C3C', // 红色
    weather: {
      temp: '12℃~18℃',
      tips: '有小雨，记得带伞哦 ☔️',
      icon: 'umbrella-outline',
    },
    locations: [
      {
        id: '2-0',
        name: '三里屯洲际酒店',
        coordinate: {latitude: 39.934888, longitude: 116.453982},
        description: '位于三里屯核心区域，感受时尚氛围',
        image: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
        type: LocationType.STARTING_POINT,
        departureTime: '10:00',
      },
      {
        id: '2-1',
        name: '三里屯太古里',
        coordinate: {latitude: 39.9373, longitude: 116.4551},
        description: '北京著名的时尚潮流街区',
        image: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
        type: LocationType.ATTRACTION,
        remarks: {
          id: 1,
          text: '故宫博物院是世界上最大的古代文化艺术博物馆之一',
        },
        checklist: {
          title: '故宫博物院打卡清单',
          items: [
            {id: 1, value: '雨伞'},
            {id: 2, value: '充电宝'},
            {id: 3, value: '防晒霜'},
            {id: 4, value: '身份证'},
            {id: 5, value: '记得提前预定餐厅！！！！！！'},
          ],
        },
      },
      {
        id: '2-1-photo',
        name: '那里花园',
        coordinate: {latitude: 39.9365, longitude: 116.4545},
        description: '地中海风格建筑，绝美拍照打卡点',
        image: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
        type: LocationType.PHOTO_SPOT,
        gallery: [
          require('../../../assets/Image/BgImg/WechatIMG2332.jpeg'),
          require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
          require('../../../assets/Image/BgImg/WechatIMG3151.jpeg'),
          require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
          require('../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
        ],
      },
      {
        id: '2-2',
        name: '798艺术区',
        coordinate: {latitude: 39.984924, longitude: 116.494287},
        description: '汇集了画廊、设计室、艺术展示空间等',
        image: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
        type: LocationType.ATTRACTION,
        remarks: {
          id: 1,
          text: '故宫博物院是世界上最大的古代文化艺术博物馆之一',
        },
        checklist: {
          title: '故宫博物院打卡清单',
          items: [
            {id: 1, value: '雨伞'},
            {id: 2, value: '充电宝'},
            {id: 3, value: '防晒霜'},
            {id: 4, value: '身份证'},
            {id: 5, value: '记得提前预定餐厅！！！！！！'},
          ],
        },
      },
      {
        id: '2-3',
        name: '奥林匹克公园',
        coordinate: {latitude: 40.007621, longitude: 116.396756},
        description: '2008年奥运会的主要举办地，包含鸟巢和水立方',
        image: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
        type: LocationType.ATTRACTION,
        remarks: {
          id: 1,
          text: '故宫博物院是世界上最大的古代文化艺术博物馆之一',
        },
        checklist: {
          title: '故宫博物院打卡清单',
          items: [
            {id: 1, value: '雨伞'},
            {id: 2, value: '充电宝'},
            {id: 3, value: '防晒霜'},
            {id: 4, value: '身份证'},
            {id: 5, value: '记得提前预定餐厅！！！！！！'},
          ],
        },
      },
    ],
  },
  {
    day: 3,
    date: '10/26',
    title: '传统风貌之旅',
    color: '#F1C40F', // 黄色
    weather: {
      temp: '10℃~16℃',
      tips: '多云转晴，记得穿件外套 🧥',
      icon: 'sun-outline',
    },
    locations: [
      {
        id: '3-0',
        name: '漫心酒店(前门)',
        coordinate: {latitude: 39.898, longitude: 116.398},
        description: '体验老北京胡同文化',
        image: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
        type: LocationType.STARTING_POINT,
        departureTime: '09:30',
      },
      {
        id: '3-1',
        name: '天坛公园',
        coordinate: {latitude: 39.881949, longitude: 116.410886},
        description: '明清两代皇帝“祭天”“祈谷”的场所',
        image: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
        type: LocationType.ATTRACTION,
      },
      {
        id: '3-2',
        name: '前门大街',
        coordinate: {latitude: 39.897222, longitude: 116.398056},
        description: '北京著名的商业街，保留了古老风貌',
        image: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
        type: LocationType.ATTRACTION,
        remarks: {
          id: 1,
          text: '故宫博物院是世界上最大的古代文化艺术博物馆之一',
        },
        checklist: {
          title: '故宫博物院打卡清单',
          items: [
            {id: 1, value: '雨伞'},
            {id: 2, value: '充电宝'},
            {id: 3, value: '防晒霜'},
            {id: 4, value: '身份证'},
            {id: 5, value: '记得提前预定餐厅！！！！！！'},
          ],
        },
      },
      {
        id: '3-1-photo',
        name: '798艺术区',
        coordinate: {latitude: 39.984924, longitude: 116.494287},
        description: '汇集了画廊、设计室、艺术展示空间等',
        image: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
        type: LocationType.PHOTO_SPOT,
        gallery: [
          require('../../../assets/Image/BgImg/WechatIMG2332.jpeg'),
          require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
          require('../../../assets/Image/BgImg/WechatIMG3151.jpeg'),
          require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
          require('../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
        ],
      },
      {
        id: '3-3',
        name: '什刹海',
        coordinate: {latitude: 39.939633, longitude: 116.386859},
        description: '北京城内面积最大、风貌保存最完整的一片历史街区',
        image: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
        type: LocationType.ATTRACTION,
        remarks: {
          id: 1,
          text: '故宫博物院是世界上最大的古代文化艺术博物馆之一',
        },
        checklist: {
          title: '故宫博物院打卡清单',
          items: [
            {id: 1, value: '雨伞'},
            {id: 2, value: '充电宝'},
            {id: 3, value: '防晒霜'},
            {id: 4, value: '身份证'},
            {id: 5, value: '记得提前预定餐厅！！！！！！'},
          ],
        },
      },
    ],
  },
];
