import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';

const RadarChartWidget = ({ data }) => {
  const { series } = data;
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={series}>
        <PolarGrid />
        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
        <PolarRadiusAxis angle={30} domain={[0, 150]} tick={{ fontSize: 10 }} />
        <Radar name="Misconfigurations" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
        <Legend iconSize={10} wrapperStyle={{ fontSize: '12px' }} />
      </RadarChart>
    </ResponsiveContainer>
  );
};

export default RadarChartWidget;