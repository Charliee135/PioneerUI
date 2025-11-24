import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {SelectedItemsState} from '../type/dayState';

const initialState: SelectedItemsState = {
  selectedItems: {},
};

const selectedItemsSlice = createSlice({
  name: 'selectedItems',
  initialState,
  reducers: {
    toggleItem: (
      state,
      action: PayloadAction<{cardId: string; item: string}>,
    ) => {
      const {cardId, item} = action.payload;

      // 如果 cardId 不存在，初始化为空数组
      if (!state.selectedItems[cardId]) {
        state.selectedItems[cardId] = [];
      }

      const currentItems = state.selectedItems[cardId];

      if (currentItems.includes(item)) {
        state.selectedItems[cardId] = currentItems.filter(
          selectedItem => selectedItem !== item,
        );
      } else if (currentItems.length < 3) {
        state.selectedItems[cardId].push(item);
      }
    },
  },
});

export const {toggleItem} = selectedItemsSlice.actions;
export default selectedItemsSlice.reducer;
