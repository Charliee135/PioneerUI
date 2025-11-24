import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {DateState} from '../type/dateState';

const initialState: DateState = {
  selectedRange: null,
};

const dateSlice = createSlice({
  name: 'date',
  initialState,
  reducers: {
    setSelectedRange: (
      state,
      action: PayloadAction<DateState['selectedRange']>,
    ) => {
      state.selectedRange = action.payload;
    },
  },
});

export const {setSelectedRange} = dateSlice.actions;
export default dateSlice.reducer;
