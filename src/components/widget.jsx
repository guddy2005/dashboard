import { useDispatch } from 'react-redux';
import { removeWidget } from '../store/dashboardslice';
import { FaTimes } from 'react-icons/fa';
import PieChartWidget from './widget/PieChartWidget';
import BarChartWidget from './widget/barChartWidget';
import LineChartWidget from './widget/LineChartWidget';
import AreaChartWidget from './widget/AreaChartWidget';
import RadarChartWidget from './widget/RadarChartWidget';
import ComposedChartWidget from './widget/ComposedChartWidget';
import TreemapWidget from './widget/TreeMapChart';
import GanttChartWidget from './widget/GanttChartWidget';




const StatWidget = ({ data }) => (
  <div className="flex items-center justify-center h-full">
    <div className="text-center">
      <div className="text-3xl font-bold text-gray-800">{data.value}</div>
      <div className="text-sm text-gray-500">{data.label || data.message}</div>
    </div>
  </div>
);

const Widget = ({ widget, categoryId }) => {
  const dispatch = useDispatch();
  const handleRemove = () => dispatch(removeWidget({ categoryId, widgetId: widget.id }));

  
  const renderWidgetContent = () => {
    switch (widget.type) {
      case 'pie': return <PieChartWidget data={widget.data} />;
      case 'bar': return <BarChartWidget data={widget.data} />;
      case 'stat': return <StatWidget data={widget.data} />;
      case 'line': return <LineChartWidget data={widget.data} />;
      case 'area': return <AreaChartWidget data={widget.data} />;
      case 'radar': return <RadarChartWidget data={widget.data} />;
      case 'composed': return <ComposedChartWidget data={widget.data} />;
      case 'treemap': return <TreemapWidget data={widget.data} />;
      case 'gantt': return <GanttChartWidget data={widget.data} />;
      default: return <div className="text-center text-gray-500">Chart type '{widget.type}' not supported yet.</div>;
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm flex flex-col h-48">
      <header className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-sm text-gray-700">{widget.title}</h3>
        <button onClick={handleRemove} className="text-gray-400 hover:text-red-500">
          <FaTimes />
        </button>
      </header>
      <main className="flex-grow text-xs">
        {renderWidgetContent()}
      </main>
    </div>
  );
};

export default Widget;