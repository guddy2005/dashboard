
import { ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

const ComposedChartWidget = ({ data }) => {
  const { series } = data;
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={series} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" tick={{ fontSize: 10 }} />
        <YAxis yAxisId="left" orientation="left" stroke="#8884d8" tick={{ fontSize: 10 }} />
        <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" tick={{ fontSize: 10 }} />
        <Tooltip wrapperStyle={{ fontSize: '12px' }} />
        <Legend iconSize={10} wrapperStyle={{ fontSize: '12px' }} />
        <Bar dataKey="scans" yAxisId="right" barSize={20} fill="#413ea0" />
        <Line type="monotone" dataKey="anomalies" yAxisId="left" stroke="#ff7300" />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

export default ComposedChartWidget;