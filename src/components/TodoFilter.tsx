import { FilterType } from '../types';

interface Props {
  filter: FilterType;
  setFilter: (f: FilterType) => void;
}

export function TodoFilter({ filter, setFilter }: Props) {
  const filters: FilterType[] = ['All', 'Active', 'Completed'];
  return (
    <div className="flex space-x-2 my-4">
      {filters.map(f => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
            filter === f 
              ? 'bg-blue-600 text-white shadow-sm' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
