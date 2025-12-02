import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {ThemePickerState} from '../type/themePicker';

const initialState: ThemePickerState = {
  selectedText: [],
};

const themePickerSlice = createSlice({
  name: 'themePicker',
  initialState,
  reducers: {
    setSelectedText: (state, action: PayloadAction<string[]>) => {
      state.selectedText = action.payload;
    },
  },
});

export const {setSelectedText} = themePickerSlice.actions;

export default themePickerSlice.reducer;
