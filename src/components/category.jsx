import Widget from './widget';

const Category = ({ category, onAddWidgetClick }) => {
  return (
    <section className="mb-12">
      <h2 className="text-base font-semibold text-gray-600 mb-4">{category.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {category.widgets.map((widget) => (
          <Widget key={widget.id} widget={widget} categoryId={category.id} />
        ))}
        <div 
          onClick={() => onAddWidgetClick(category.id)}
          className="flex items-center justify-center bg-white border-2 border-dashed border-gray-300 rounded-xl h-48 text-gray-400 hover:text-gray-600 hover:border-gray-400 cursor-pointer transition-colors"
        >
          <span>+ Add Widget</span>
        </div>
      </div>
    </section>
  );
};

export default Category;