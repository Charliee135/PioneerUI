import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {BudgetState} from '../type/budgetState';

const initialState: BudgetState = {
  budget: '',
  currency: 'Dollar',
};

const budgetSlice = createSlice({
  name: 'budget',
  initialState,
  reducers: {
    setCurrency: (state, action: PayloadAction<string>) => {
      state.currency = action.payload;
    },
    setBudget: (state, action: PayloadAction<string>) => {
      state.budget = action.payload;
    },
  },
});

export const {setBudget, setCurrency} = budgetSlice.actions;
export default budgetSlice.reducer;
