import {createSlice} from '@reduxjs/toolkit';

/**
 * 自定义计划地点信息管理的 Redux Slice
 * 每个 planId（每个 Plan 组件）都有独立的地点信息
 */
const planLocationSlice = createSlice({
  name: 'planLocation',
  initialState: {
    planLocations: {}, // 存储每个 Plan 组件的地点信息，key 为 planId
    dayPlans: {}, // 存储每一天对应的 planId 列表，key 为 day
  },
  reducers: {
    // 设置某天的 planId 列表
    setDayPlans: (state, action) => {
      const {day, planIds} = action.payload;
      state.dayPlans[day] = planIds;
    },
    // 设置指定 Plan 的地点
    setPlanLocation: (state, action) => {
      const {planId, location} = action.payload;
      state.planLocations[planId] = location;
    },
    // 清除指定 Plan 的地点
    clearPlanLocation: (state, action) => {
      const {planId} = action.payload;
      delete state.planLocations[planId];
    },
    // 清除所有地点
    clearAllPlanLocations: state => {
      state.planLocations = {};
    },
  },
});

export const {
  setPlanLocation,
  clearPlanLocation,
  clearAllPlanLocations,
  setDayPlans,
} = planLocationSlice.actions;
export default planLocationSlice.reducer;
