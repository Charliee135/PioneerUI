export type TabRouteName = 'home' | 'map' | 'plannerEntry' | 'social' | 'setting';

export interface TabItemConfig {
  routeName: TabRouteName;
  label: string;
  icon: string;
  activeIcon?: string;
  isFloatingAction?: boolean;
}

// 将底部栏配置集中声明，后续调整文案、图标或顺序时不需要改 JSX 结构。
export const TAB_ITEMS: TabItemConfig[] = [
  {
    routeName: 'home',
    label: 'Home',
    icon: 'home-outline',
    activeIcon: 'home',
  },
  {
    routeName: 'map',
    label: 'Map',
    icon: 'pin-outline',
    activeIcon: 'pin',
  },
  {
    routeName: 'plannerEntry',
    label: '',
    icon: 'plus-circle-outline',
    activeIcon: 'plus-circle',
    isFloatingAction: true,
  },
  {
    routeName: 'social',
    label: 'Social',
    icon: 'message-circle-outline',
    activeIcon: 'message-circle',
  },
  {
    routeName: 'setting',
    label: 'Profile',
    icon: 'person-outline',
    activeIcon: 'person',
  },
];
