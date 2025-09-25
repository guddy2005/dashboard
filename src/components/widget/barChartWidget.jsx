

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';

const BarChartWidget = ({ data }) => {

  const { series, layout } = data;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={series}
        layout={layout || 'vertical'}
        margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        
        {layout === 'horizontal' ? (
          <>
            <XAxis type="number" hide />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} />
          </>
        ) : (
          <>
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis />
          </>
        )}
        
        <Tooltip cursor={{ fill: '#f5f5f5' }} />
        <Legend iconSize={10} wrapperStyle={{ fontSize: '12px' }} />
        
        {Object.keys(series[0]).filter(key => key !== 'name').map((key, index) => (
          <Bar key={key} dataKey={key} fill={index === 0 ? '#10b981' : '#ef4444'} barSize={20} />
        ))}
        
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarChartWidget;