import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchTerm } from '../store/dashboardslice';
import { FiSearch, FiBell, FiSettings, FiMenu } from 'react-icons/fi';
import NotificationDropdown from './NotificationDropdown';

const MainHeader = () => {
    const dispatch = useDispatch();
    const searchTerm = useSelector((state) => state.dashboard.searchTerm);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const hasNotifications = true; 

    const handleSearchChange = (event) => {
      dispatch(setSearchTerm(event.target.value));
    };

    return (
      <div className="w-full bg-white px-4 sm:px-6 py-3 flex justify-between items-center border-b border-gray-200">
        <div className="flex items-center space-x-4">
          <button className="text-gray-600 md:hidden">
            <FiMenu size={22} />
          </button>
          <div className="hidden md:flex text-sm text-gray-500">
            <span>Home</span>
            <span className="mx-2">/</span>
            <span className="text-gray-800 font-medium">Dashboard V2</span>
          </div>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="hidden sm:flex relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search anything..."
              value={searchTerm} 
              onChange={handleSearchChange} 
              className="w-40 lg:w-64 pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-3">
            <button className="p-2 rounded-full sm:hidden hover:bg-gray-100">
              <FiSearch className="text-gray-600" />
            </button>
            <div className="relative">
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)} 
                className="p-2 rounded-full hover:bg-gray-100"
              >
                <FiBell className="text-gray-600" />
                {hasNotifications && (
                  <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                )}
              </button>
              <NotificationDropdown isOpen={isNotificationsOpen} />
            </div>
            <button className="p-2 rounded-full hover:bg-gray-100">
              <FiSettings className="text-gray-600" />
            </button>
            <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>
    );
};

export default MainHeader;