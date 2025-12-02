import {configureStore} from '@reduxjs/toolkit';
import dateReducer from './components/dateSlice';
import peopleReducer from './components/peopleCountSlice';
import themePickerReducer from './components/themePickSlice';
import selectedItemsReducer from './components/dayItemSlice';
import budgetReducer from './components/budgetSlice';
import startingPointReducer from './components/startingPointSlice';
import planLocationReducer from './components/planLocationSlice';

const store = configureStore({
  reducer: {
    date: dateReducer,
    people: peopleReducer,
    themePicker: themePickerReducer,
    selectedItems: selectedItemsReducer,
    budget: budgetReducer,
    startingPoint: startingPointReducer,
    planLocation: planLocationReducer,
  },
});

export default store;
