
const StatWidget = ({ data }) => {
  return (
 
    <div className="flex items-center justify-center h-full">
      <div className="text-center">

        {data.value && (
          <div className="text-4xl font-bold text-gray-800">{data.value}</div>
        )}
        
        {data.unit && <div className="text-sm text-gray-500">{data.unit}</div>}
        {data.label && <div className="text-sm text-gray-500">{data.label}</div>}

        {data.message && (
          <div className="text-base text-gray-500">{data.message}</div>
        )}
      </div>
    </div>
  );
};

export default StatWidget;