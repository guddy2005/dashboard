
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

const AreaChartWidget = ({ data }) => {
  const { series } = data;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={series} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis dataKey="name" tick={{ fontSize: 10 }} />
        <YAxis tick={{ fontSize: 10 }} />
        <Tooltip wrapperStyle={{ fontSize: '12px' }} />
        <Legend iconSize={10} wrapperStyle={{ fontSize: '12px' }} />
        <Area type="monotone" dataKey="networking" stackId="1" stroke="#8884d8" fill="#8884d8" />
        <Area type="monotone" dataKey="fileAccess" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default AreaChartWidget;