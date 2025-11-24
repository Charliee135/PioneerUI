import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {PeopleState} from '../type/peopleCountState';

const initialState: PeopleState = {
  childrenCount: 0,
  adultCount: 0,
  elderlyCount: 0,
  energyCount: 0,
  totalCount: 0,
  activityPacked: 0,
};

const peopleSlice = createSlice({
  name: 'people',
  initialState,
  reducers: {
    setChildrenCount: (state, action: PayloadAction<number>) => {
      state.childrenCount = action.payload;
      state.totalCount =
        state.childrenCount +
        state.adultCount +
        state.elderlyCount +
        state.energyCount;
    },
    setAdultCount: (state, action: PayloadAction<number>) => {
      state.adultCount = action.payload;
      state.totalCount =
        state.childrenCount +
        state.adultCount +
        state.elderlyCount +
        state.energyCount;
    },
    setElderlyCount: (state, action: PayloadAction<number>) => {
      state.elderlyCount = action.payload;
      state.totalCount =
        state.childrenCount +
        state.adultCount +
        state.elderlyCount +
        state.energyCount;
    },
    setEnergyCount: (state, action: PayloadAction<number>) => {
      state.energyCount = action.payload;
      state.totalCount =
        state.childrenCount +
        state.adultCount +
        state.elderlyCount +
        state.energyCount;
      state.activityPacked = state.energyCount;
    },
  },
});

export const {
  setChildrenCount,
  setAdultCount,
  setElderlyCount,
  setEnergyCount,
} = peopleSlice.actions;

export default peopleSlice.reducer;
