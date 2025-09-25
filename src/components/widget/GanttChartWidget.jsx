
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const GanttChartWidget = ({ data }) => {
 
  const processedData = data.series.map(item => {
    const start = new Date(item.start).getTime();
    const end = new Date(item.end).getTime();
    const duration = end - start;
    return {
      task: item.task,
      start: start, 
      duration: duration 
    };
  });
  
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={processedData}
        layout="vertical"
        margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
      >
        <XAxis type="number" hide />
        <YAxis type="category" dataKey="task" tick={{ fontSize: 10 }} width={100} />
        <Tooltip
          formatter={(value, name) => {
            if (name === 'duration') {
              const days = value / (1000 * 60 * 60 * 24);
              return `${days.toFixed(0)} days`;
            }
            return null;
          }}
        />
        <Bar dataKey="start" stackId="a" fill="transparent" />
        <Bar dataKey="duration" stackId="a" fill="#8884d8" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default GanttChartWidget;