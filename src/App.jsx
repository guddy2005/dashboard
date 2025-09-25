import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setDashboardData, addWidget, setDateFilter } from './store/dashboardslice';
import initialData from './data/dashboard.json';
import Dashboard from './components/Dashboard';
import MainHeader from './components/mainheader';
import AddWidgetModal from './components/addwidgetmodel';
import { IoAdd } from "react-icons/io5";
import { FiMoreVertical, FiHelpCircle } from "react-icons/fi";
import { FaChevronDown } from "react-icons/fa";
import './App.css';

function App() {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const { categories, dateFilter } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(setDashboardData(initialData));
  }, [dispatch]);

  const handleDateFilterChange = (event) => {
    dispatch(setDateFilter(event.target.value));
  };

  const handleOpenModal = (categoryId) => {
    if (categoryId) {
      setSelectedCategoryId(categoryId);
    } else if (categories && categories.length > 0) {
      setSelectedCategoryId(categories[0].id);
    }
    setIsModalOpen(true);
  };

  const handleConfirmAdd = (selectedWidgets) => {
    selectedWidgets.forEach(widget => {
      const newWidgetInstance = { ...widget, id: `${widget.id}-${Date.now()}` };
      dispatch(addWidget({ categoryId: selectedCategoryId, widget: newWidgetInstance }));
    });
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <MainHeader />
      <div className="px-4 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <h1 className="text-xl font-semibold text-gray-800">CNAPP Dashboard</h1>
          <div className="flex items-center justify-start sm:justify-end flex-wrap gap-2">
            <button 
              onClick={() => handleOpenModal(categories[0]?.id)} 
              className="flex items-center justify-center space-x-2 px-3 py-1.5 bg-blue-500 text-white text-sm font-medium rounded-md hover:bg-blue-600"
            >
              <IoAdd size={18} />
              <span className="hidden sm:inline">Add Widget</span>
            </button>
            <div className="flex items-center bg-gray-100 p-1 rounded-lg space-x-1">
              <button className="p-2 text-gray-500 hover:bg-white rounded-md"><FiMoreVertical /></button>
              <button className="p-2 text-gray-500 hover:bg-white rounded-md"><FiHelpCircle /></button>
              <select 
                value={dateFilter}
                onChange={handleDateFilterChange}
                className="px-3 py-1.5 bg-white text-gray-700 text-sm font-medium border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Time</option>
                <option value="last_2_days">Last 2 days</option>
                <option value="last_7_days">Last 7 days</option>
                <option value="last_30_days">Last 30 days</option>
              </select>
            </div>
          </div>
        </div>
      </div>
      <main className="px-4 sm:px-6 pb-6">
        <Dashboard onAddWidgetClick={handleOpenModal} />
      </main>
      <AddWidgetModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmAdd}
      />
    </div>
  );
}

export default App;