export const profileAvatar = require('../../../../assets/Image/BgImg/R.32618df78f87483426195d6ece8ee813.jpeg');

export const profileStats = [
  {label: 'Followers', value: '0'},
  {label: 'Following', value: '0'},
  {label: 'Trips', value: '0'},
];

export const profileMenuItems = [
  {
    key: 'orders',
    icon: 'file-text-outline',
    title: 'Orders',
    description: 'Check recent bookings and track the status of each order.',
    route: 'OrderPage',
  },
  {
    key: 'wishlist',
    icon: 'heart-outline',
    title: 'Wishlist',
    description: 'Save places and plans you want to revisit later.',
    badge: 'Soon',
  },
  {
    key: 'settings',
    icon: 'settings-2-outline',
    title: 'Settings',
    description: 'Open account, notification and preference controls.',
    route: 'Settings',
  },
];

export const recentTrips = [
  {
    id: 'trip-1',
    image: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    title: 'Beijing City Walk',
    peopleCount: 3,
    price: 3200,
    highlights: ['Route plan', 'Food & stay'],
  },
  {
    id: 'trip-2',
    image: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    title: 'Weekend in Beijing',
    peopleCount: 3,
    price: 3400,
    highlights: ['Art spots', 'Hotel package'],
  },
  {
    id: 'trip-3',
    image: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    title: 'Beijing Discovery',
    peopleCount: 3,
    price: 3500,
    highlights: ['City route', 'Local dining'],
  },
  {
    id: 'trip-4',
    image: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    title: 'Hidden Beijing',
    peopleCount: 3,
    price: 3200,
    highlights: ['Flexible plan', 'Shared stay'],
  },
];
