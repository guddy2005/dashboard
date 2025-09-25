import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import Category from './category';

const Dashboard = ({ onAddWidgetClick }) => {
  const { categories, dateFilter, searchTerm } = useSelector((state) => state.dashboard);

  const filteredCategories = useMemo(() => {
    const lowercasedSearchTerm = searchTerm ? searchTerm.toLowerCase() : '';
    const cutoffDate = new Date();
    if (dateFilter === 'last_2_days') {
      cutoffDate.setDate(cutoffDate.getDate() - 2);
    } else if (dateFilter === 'last_7_days') {
      cutoffDate.setDate(cutoffDate.getDate() - 7);
    } else if (dateFilter === 'last_30_days') {
      cutoffDate.setDate(cutoffDate.getDate() - 30);
    }
    if (!categories) {
      return [];
    }
    return categories.map(category => ({
      ...category,
      widgets: category.widgets.filter(widget => {
        const dateFilterPassed = dateFilter === 'all' || (widget.lastUpdated && new Date(widget.lastUpdated) > cutoffDate);
        const searchFilterPassed = widget.title.toLowerCase().includes(lowercasedSearchTerm);
        return dateFilterPassed && searchFilterPassed;
      })
    }));
  }, [categories, dateFilter, searchTerm]);

  return (
    <div>
      {filteredCategories.map((category) => (
        <Category 
          key={category.id} 
          category={category} 
          onAddWidgetClick={onAddWidgetClick} 
        />
      ))}
    </div>
  );
};

export default Dashboard;