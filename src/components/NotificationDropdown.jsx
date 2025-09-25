import React from 'react';
import { FiAlertTriangle, FiFileText, FiSettings, FiCheckCircle } from 'react-icons/fi';

const notifications = [
  { 
    id: 1, 
    title: 'New security alert on pod-xyz', 
    time: '5 minutes ago',
    icon: <FiAlertTriangle className="text-red-500" />,
    unread: true 
  },
  { 
    id: 2, 
    title: 'Compliance report Q3 is ready', 
    time: '1 hour ago',
    icon: <FiFileText className="text-blue-500" />,
    unread: true 
  },
  { 
    id: 3, 
    title: 'System maintenance scheduled for tonight', 
    time: 'Yesterday',
    icon: <FiSettings className="text-gray-500" />,
    unread: false 
  },
  {
    id: 4,
    title: 'Deployment to production successful',
    time: '2 days ago',
    icon: <FiCheckCircle className="text-green-500" />,
    unread: false
  }
];

const NotificationDropdown = ({ isOpen }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="absolute top-14 right-0 w-80 sm:w-96 bg-white rounded-lg shadow-2xl border border-gray-100 z-50 animate-fade-in-down">
      <header className="flex justify-between items-center p-3 border-b border-gray-100">
        <h3 className="font-semibold text-sm text-gray-800">
          Notifications
        </h3>
        <button className="text-xs text-blue-600 font-medium hover:text-blue-800">
          Mark all as read
        </button>
      </header>
      
      <ul className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
        {notifications.map(notification => (
          <li key={notification.id} className="relative flex items-start space-x-3 p-3 hover:bg-gray-50 cursor-pointer">
            <div className="flex-shrink-0 text-xl pt-1">
              {notification.icon}
            </div>
            <div className="flex-1">
              <p className={`text-sm ${notification.unread ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                {notification.title}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {notification.time}
              </p>
            </div>
            {notification.unread && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <span className="block h-2.5 w-2.5 rounded-full bg-blue-500"></span>
              </div>
            )}
          </li>
        ))}
      </ul>
      
      <footer className="p-2 text-center text-sm text-blue-600 font-medium hover:bg-gray-50 cursor-pointer rounded-b-lg border-t border-gray-100">
        View all notifications
      </footer>
    </div>
  );
};

export default NotificationDropdown;