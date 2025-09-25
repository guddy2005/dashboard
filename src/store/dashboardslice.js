import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  categories: [],
  searchTerm: '', 
  dateFilter: 'all', 
};

export const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setDashboardData: (state, action) => {
      state.categories = action.payload;
    },
     setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    addWidget: (state, action) => {
      const { categoryId, widget } = action.payload;
      const targetCategory = state.categories.find(cat => cat.id === categoryId);
      if (targetCategory) {
        targetCategory.widgets.push(widget);
      }
    },
    removeWidget: (state, action) => {
      const { categoryId, widgetId } = action.payload;
      const category = state.categories.find(cat => cat.id === categoryId);
      if (category) {
        category.widgets = category.widgets.filter(widget => widget.id !== widgetId);
      }
    },
    
    setDateFilter: (state, action) => {
      state.dateFilter = action.payload;
    },
  },
});


export const { setDashboardData, addWidget, removeWidget, setDateFilter ,setSearchTerm } = dashboardSlice.actions;
export default dashboardSlice.reducer;