
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';


const PieChartWidget = ({ data }) => {

  const { total, series } = data;


  const renderLegend = (props) => {
    const { payload } = props;
    return (
      <ul className="flex flex-col justify-center h-full text-xs space-y-1">
        {payload.map((entry, index) => (
          <li key={`item-${index}`} className="flex items-center">
            <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: entry.color }}></span>
            <span className="text-gray-600 mr-1">{entry.payload.name}:</span>
            <span className="font-semibold text-gray-800">{entry.payload.value}</span>
          </li>
        ))}
      </ul>
    );
  };

  return (

    <div className="flex h-full w-full items-center">
      
  
      <div className="w-1/2 h-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={series}
       
              innerRadius="70%" 
              outerRadius="100%"
              paddingAngle={2}
              dataKey="value"
            >
           
              {series.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>


        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-bold text-gray-800">{total}</span>
          <span className="text-xs text-gray-500">Total</span>
        </div>
      </div>

   
      <div className="w-1/2 h-full pl-4">
        <Legend content={renderLegend} verticalAlign="middle" />
      </div>
    </div>
  );
};

export default PieChartWidget;