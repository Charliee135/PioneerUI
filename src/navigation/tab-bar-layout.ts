export const TAB_BAR_BASE_HEIGHT = 74;
export const TAB_BAR_MIN_BOTTOM_INSET = 10;
export const TAB_BAR_CONTENT_BOTTOM_BUFFER = 24;

export const getTabBarContainerBottomPadding = (bottomInset: number): number =>
  Math.max(bottomInset, TAB_BAR_MIN_BOTTOM_INSET);

export const getTabScreenBottomSpacing = (bottomInset: number): number =>
  TAB_BAR_BASE_HEIGHT +
  getTabBarContainerBottomPadding(bottomInset) +
  TAB_BAR_CONTENT_BOTTOM_BUFFER;
