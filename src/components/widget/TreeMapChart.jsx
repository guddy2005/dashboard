
import React from 'react';
import { Treemap, ResponsiveContainer, Tooltip } from 'recharts';

const TreemapWidget = ({ data }) => {
  const { series } = data;
  
  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#FF8042'];

  return (
    <ResponsiveContainer width="100%" height="100%">
      <Treemap
        data={series}
        dataKey="size"
        ratio={4 / 3}
        stroke="#fff"
        fill="#8884d8"
      >
        <Tooltip />
      </Treemap>
    </ResponsiveContainer>
  );
};

export default TreemapWidget;