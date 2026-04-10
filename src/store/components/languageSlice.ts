import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import {getDeviceLanguage} from '../../i18n';
import type {AppLanguage, LanguageState} from '../type/languageState';

const initialState: LanguageState = {
  currentLanguage: getDeviceLanguage(),
};

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<AppLanguage>) => {
      state.currentLanguage = action.payload;
    },
  },
});

export const {setLanguage} = languageSlice.actions;
export default languageSlice.reducer;
