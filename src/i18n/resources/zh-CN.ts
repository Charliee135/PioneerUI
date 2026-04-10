const zhCN = {
  common: {
    languages: {
      en: 'English',
      'zh-CN': '简体中文',
    },
  },
  settings: {
    home: {
      title: '设置',
      subtitle: '管理你的账号体验',
      heroBadgeText: '舒适设置',
      heroTitle: '为你的账号保留一块更柔和的空间',
      heroDescription:
        '把常用设置整理得更清晰，同时延续路线页那种安静、轻松的旅行氛围。',
      heroTags: {
        personal: '个性化',
        lightBlue: '浅蓝色',
        gentle: '柔和',
      },
      personalSetupTitle: '个人设置',
      personalSetupDescription: '账号、偏好和通知等核心设置入口。',
      supportTitle: '支持',
      supportDescription: '帮助信息与产品说明。',
      footer: {
        switchAccount: '切换账号',
        logout: '退出登录',
      },
      items: {
        account: {
          label: '账号',
          description: '管理密码、手机号和已连接服务。',
        },
        preferences: {
          label: '用户偏好',
          description: '语言、日期、距离与时间格式。',
        },
        notifications: {
          label: '通知',
          description: '细调提醒、提及和推荐消息。',
        },
        mailboxes: {
          label: '关联邮箱',
          description: '连接邮箱后可自动同步旅行预订信息。',
        },
        helpCenter: {
          label: '帮助中心',
          description: '查看常见账号问题与支持说明。',
          value: '即将推出',
        },
        about: {
          label: '关于 Pioneer',
          description: '版本信息、隐私条款和产品介绍。',
          value: 'v1.0',
        },
      },
    },
    preference: {
      title: '用户偏好',
      subtitle: '地区与阅读偏好',
      heroTitle: '更简单的个人设置',
      heroDescription:
        '把显示、语言和格式控制拆成更清晰的小卡片，后续更容易查看和维护。',
      displayTitle: '显示',
      displayDescription: '快速调整应用整体的展示方式。',
      language: {
        label: '语言',
        description: '当前账号在已接入页面中使用的界面语言。',
        selectorTitle: '应用语言',
        selectorDescription: '在当前页直接切换支持页面使用的界面语言。',
      },
      fontSize: {
        label: '字体大小',
        value: '默认',
        description: '兼顾可读性与紧凑布局的默认字号。',
      },
      formatsTitle: '格式',
      formatsDescription: '将各项格式偏好拆开设置，后续扩展会更直接。',
      dateFormat: {
        title: '日期格式',
        subtitle: '用于行程、预订等页面中的默认日期展示方式。',
        options: ['月 / 日（例如 3/21）', '日 / 月（例如 21/3）'],
      },
      distanceFormat: {
        title: '距离格式',
        subtitle: '用于路线距离和导航预估等信息展示。',
        options: ['英里（例如 50 mi）', '公里（例如 80 km）'],
      },
      timeFormat: {
        title: '时间格式',
        subtitle: '应用于活动时间、行程安排和提醒。',
        options: ['12 小时制（例如 下午 2:00）', '24 小时制（例如 14:00）'],
      },
    },
  },
  home: {
    hero: {
      eyebrow: 'Pioneer 首页',
      title: '找到一种更平静、更明亮的旅行方式。',
      subtitle: '轻松规划，舒展探索，让每一次出行都保留温度。',
    },
    search: {
      label: '你想去哪里？',
      hint: '发现城市、路线和更柔和的旅行灵感',
    },
    metrics: {
      savedSpots: '已收藏地点',
      activePlans: '进行中计划',
      newStories: '新故事',
    },
    quickActions: {
      plan: {
        title: '创建计划',
        subtitle: '打开你的主规划页',
      },
      map: {
        title: '探索地图',
        subtitle: '看看你周围的地点',
      },
      buddy: {
        title: '寻找旅伴',
        subtitle: '认识节奏相近的旅行伙伴',
      },
      story: {
        title: '阅读故事',
        subtitle: '看看别人喜欢的内容',
      },
    },
    sections: {
      quickStart: {
        eyebrow: '快速开始',
        title: '先选好你下一步想要的旅行氛围',
        subtitle: '用几个轻量入口，让首页保持有用、简单又舒服。',
      },
      planning: {
        eyebrow: '规划中',
        title: '继续完善一份轻柔的城市计划',
        subtitle: '把未完成的路线留在眼前，让下一次决策更轻松。',
        actionLabel: '打开规划',
      },
      travelTogether: {
        eyebrow: '一起旅行',
        title: '寻找节奏温和的人',
        subtitle: '找到旅行步调更接近你的友好伙伴。',
        actionLabel: '查看更多',
        moreLabel: '查看更多',
        moreCaption: '更多人、路线和故事',
      },
      bluePicks: {
        eyebrow: '蓝色精选',
        title: '清爽又温暖的目的地',
        subtitle: '用一张大卡片带几张小灵感卡，让这一块更有层次但不吵闹。',
        actionLabel: '探索地图',
      },
      inspiration: {
        eyebrow: '灵感',
        title: '给下一次轻松出走的小点子',
        subtitle: '用柔和轮播增加一点流动感，同时保持内容易读。',
      },
      community: {
        eyebrow: '社区',
        title: '让旅行保持人味的故事',
        subtitle: '来自社区的短笔记会让首页更鲜活、更温暖，也更有用。',
        actionLabel: '打开社交',
      },
    },
    planner: {
      badge: '进行中',
      title: '北京的蓝色周末',
      description: '画廊光线、慢节奏早午餐和傍晚河边散步的柔和组合。',
      date: '9 月 11 日 - 9 月 18 日',
      travelers: '3 位旅行者',
    },
    spotlight: {
      tag: '编辑推荐的柔和之选',
      title: '适合安静发光周末的成都',
      description: '老街、绿荫和轻松的本地风味，让这座城市同时有趣又让人放松。',
      footer: '查看路线详情',
    },
    companions: {
      luna: {
        role: '摄影爱好者',
        requirement: '想在成都安排一个安静的博物馆与咖啡馆周末。',
        tag: '轻柔旅行',
      },
      milo: {
        role: '慢节奏探索者',
        requirement: '计划用 3 天时间走走老街和河边风景。',
        tag: '3 天',
      },
      nina: {
        role: '美食搭子',
        requirement: '想找人一起去试试当地早餐店。',
        tag: '吃货',
      },
    },
    destinations: {
      chengdu: {
        title: '成都',
        description: '绿荫街道、熊猫气质，还有缓慢又温暖的城市节奏。',
        meta: '2 天放松',
      },
      qingdao: {
        title: '青岛',
        description: '海风、金色落日和轻松的海边散步。',
        meta: '周末海岸',
      },
      hangzhou: {
        title: '杭州',
        description: '湖边的安静清晨和优雅的茶馆时光。',
        meta: '柔和逃离',
      },
    },
    inspirations: {
      route: {
        title: '蓝色清晨路线',
        description: '先沿河散步，再慢慢走进本地市场。',
        period: '这个周末',
        mood: '轻盈清新',
      },
      cityBreak: {
        title: '温暖城市短逃离',
        description: '把街头小吃、书店和舒适角落柔和地拼在一起。',
        period: '2 晚',
        mood: '舒适旅程',
      },
      sea: {
        title: '海风笔记',
        description: '背一个简单的包，沿着明亮海岸线慢下来。',
        period: '3 天',
        mood: '平静心情',
      },
    },
    stories: {
      authorRole: '带着温度分享',
      story1: {
        title: '一份更柔和的成都小指南',
        content: '那天下午我只追着树荫、茶香和老巷子走，结果成了这个月最喜欢的城市记忆。',
        role: '社区随记',
      },
      story2: {
        title: '我是怎么做出一份蓝色周末计划的',
        content: '我把一个风景点、一顿本地餐和一次傍晚慢走搭在一起，整趟行程简单却完整。',
        role: '旅行手记',
      },
    },
    location: {
      loading: '定位中...',
      retry: '开启定位',
      error: '定位不可用',
      permissionTitle: '定位权限',
      permissionMessage: 'PioneerUI 需要获取你的定位以展示当前城市。',
      permissionAllow: '允许',
      permissionLater: '稍后再说',
    },
  },
  picker: {
    dateRangeTitle: '选择日期范围',
    confirm: '确认',
  },
} as const;

export default zhCN;
