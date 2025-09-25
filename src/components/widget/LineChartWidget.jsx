
import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

const LineChartWidget = ({ data }) => {

  const { series } = data;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={series} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis dataKey="date" tick={{ fontSize: 10 }} />
        <YAxis tick={{ fontSize: 10 }} />
        <Tooltip wrapperStyle={{ fontSize: '12px' }} />
        <Legend iconSize={10} wrapperStyle={{ fontSize: '12px' }} />
     
        <Line type="monotone" dataKey="critical" stroke="#ef4444" strokeWidth={2} />
        <Line type="monotone" dataKey="high" stroke="#f59e0b" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default LineChartWidget;