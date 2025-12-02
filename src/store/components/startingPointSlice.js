import {createSlice} from '@reduxjs/toolkit';

/**
 * 起始点信息管理的 Redux Slice
 * 每个 cardId（每天）都有独立的起始点
 */
const startingPointSlice = createSlice({
  name: 'startingPoint',
  initialState: {
    startingPoints: {}, // 存储每个卡片的起始点信息，key 为 cardId
  },
  reducers: {
    // 设置指定卡片的起始点
    setStartingPoint: (state, action) => {
      const {cardId, startingPoint} = action.payload;
      state.startingPoints[cardId] = startingPoint;
    },
    // 清除指定卡片的起始点
    clearStartingPoint: (state, action) => {
      const {cardId} = action.payload;
      delete state.startingPoints[cardId];
    },
    // 清除所有起始点
    clearAllStartingPoints: state => {
      state.startingPoints = {};
    },
  },
});

export const {setStartingPoint, clearStartingPoint, clearAllStartingPoints} =
  startingPointSlice.actions;
export default startingPointSlice.reducer;

