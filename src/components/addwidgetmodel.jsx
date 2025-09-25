import React, { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import availableWidgetsList from '../data/demoWidget.json';

const AddWidgetModal = ({ isOpen, onClose, onConfirm }) => {
  const [modalMode, setModalMode] = useState('select');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWidgets, setSelectedWidgets] = useState([]);
  const [filteredWidgets, setFilteredWidgets] = useState([]);
  const [activeCategoryTab, setActiveCategoryTab] = useState('CSPM');
  const categoryTabs = ['CSPM', 'CWPP', 'Image', 'Ticket'];
  const [customTitle, setCustomTitle] = useState('');
  const [customContent, setCustomContent] = useState('');

  useEffect(() => {
    if (modalMode === 'select') {
      const results = availableWidgetsList.filter(widget => {
        const matchesCategory = widget.category === activeCategoryTab;
        const matchesSearch = widget.title.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
      });
      setFilteredWidgets(results);
    }
  }, [searchTerm, activeCategoryTab, modalMode, availableWidgetsList]);

  if (!isOpen) {
    return null;
  }

  const handleCheckboxChange = (widget) => {
    if (selectedWidgets.some(selected => selected.id === widget.id)) {
      setSelectedWidgets(selectedWidgets.filter(selected => selected.id !== widget.id));
    } else {
      setSelectedWidgets([...selectedWidgets, widget]);
    }
  };

  const handleConfirmClick = () => {
    if (modalMode === 'select') {
      if (selectedWidgets.length === 0) {
        alert('Please select at least one widget.');
        return;
      }
      onConfirm(selectedWidgets);
    } else {
      if (!customTitle.trim() || !customContent.trim()) {
        alert('Please fill out both the widget name and text.');
        return;
      }
      const newCustomWidget = {
        id: `custom-${Date.now()}`,
        title: customTitle,
        type: 'stat',
        lastUpdated: new Date().toISOString(),
        data: { message: customContent },
      };
      onConfirm([newCustomWidget]);
    }
    setSelectedWidgets([]);
    setCustomTitle('');
    setCustomContent('');
    onClose();
  };
  
  const resetState = () => {
    setSelectedWidgets([]);
    setCustomTitle('');
    setCustomContent('');
    setSearchTerm('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex justify-center sm:justify-end z-50">
      <div className="w-full h-full bg-white shadow-xl flex flex-col sm:w-full sm:max-w-lg sm:h-full sm:rounded-l-2xl">
        <header className="flex justify-between items-center bg-blue-950 p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-white">Add Widget</h2>
          <button onClick={resetState} className="text-white hover:text-gray-200">
            <FaTimes size={20} />
          </button>
        </header>

        <div className="border-b border-gray-200">
          <nav className="flex space-x-1 p-1 bg-gray-100 rounded-lg m-4">
            <button onClick={() => setModalMode('select')} className={`w-1/2 py-2 text-sm font-medium rounded-md ${modalMode === 'select' ? 'bg-white shadow text-blue-950' : 'text-gray-600 hover:bg-gray-200'}`}>
              Select Existing
            </button>
            <button onClick={() => setModalMode('create')} className={`w-1/2 py-2 text-sm font-medium rounded-md ${modalMode === 'create' ? 'bg-white shadow text-blue-950' : 'text-gray-600 hover:bg-gray-200'}`}>
              Create New
            </button>
          </nav>
        </div>

        {modalMode === 'select' && (
          <main className="flex-grow p-6 pt-0 overflow-y-auto">
            <p className="text-sm text-gray-600 mb-4">
              Personalise your dashboard by adding the following widget
            </p>
            <div className="border-b border-gray-200 mb-4">
              <nav className="-mb-px flex space-x-6 overflow-x-auto">
                {categoryTabs.map(tab => (
                  <button key={tab} onClick={() => setActiveCategoryTab(tab)} className={`py-2 px-1 whitespace-nowrap border-b-2 font-medium text-sm ${activeCategoryTab === tab ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                    {tab}
                  </button>
                ))}
              </nav>
            </div>
            <div className="space-y-4">
              {filteredWidgets.map(widget => (
                <label key={widget.id} className="flex items-center space-x-3 cursor-pointer p-2 rounded-lg hover:bg-gray-50">
                  <input type="checkbox" checked={selectedWidgets.some(selected => selected.id === widget.id)} onChange={() => handleCheckboxChange(widget)} className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"/>
                  <span className="text-gray-700">{widget.title}</span>
                </label>
              ))}
            </div>
          </main>
        )}

        {modalMode === 'create' && (
          <main className="flex-grow p-6 pt-0 overflow-y-auto">
            <p className="text-sm text-gray-600 mb-4">
              Create a new custom widget with your own title and text.
            </p>
            <form className="space-y-4">
              <div>
                <label htmlFor="widget-name" className="block text-sm font-medium text-gray-700">Widget Name</label>
                <div className="mt-1">
                  <input type="text" id="widget-name" value={customTitle} onChange={(e) => setCustomTitle(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" placeholder="e.g., My Custom Note"/>
                </div>
              </div>
              <div>
                <label htmlFor="widget-text" className="block text-sm font-medium text-gray-700">Widget Text</label>
                <div className="mt-1">
                  <textarea id="widget-text" rows={4} value={customContent} onChange={(e) => setCustomContent(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" placeholder="Enter any text or data..."/>
                </div>
              </div>
            </form>
          </main>
        )}

        <footer className="flex justify-end items-center p-4 space-x-2 border-t border-gray-200 flex-shrink-0">
          <button onClick={resetState} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50">
            Cancel
          </button>
          <button onClick={handleConfirmClick} className="px-4 py-2 text-sm font-medium text-white bg-blue-950 border border-transparent rounded-md shadow-sm hover:bg-blue-700">
            Confirm
          </button>
        </footer>
      </div>
    </div>
  );
};

export default AddWidgetModal;