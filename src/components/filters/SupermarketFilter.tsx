import React from 'react';
import { Check, X } from 'lucide-react';
import { Supermarket } from '../../types';

interface SupermarketFilterProps {
  supermarkets: Supermarket[];
  selected: string[];
  onToggle: (id: string) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
}

export const SupermarketFilter: React.FC<SupermarketFilterProps> = ({
  supermarkets,
  selected,
  onToggle,
  onSelectAll,
  onClearAll,
}) => {
  const allSelected = selected.length === supermarkets.length;

  return (
    <div className="w-full bg-white rounded-xl p-4 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-700">Filter by Supermarket</h3>
        <div className="flex gap-2">
          <button
            onClick={onSelectAll}
            className="text-xs px-3 py-1 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors font-medium"
          >
            Select All
          </button>
          <button
            onClick={onClearAll}
            className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors font-medium"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {supermarkets.map((supermarket) => {
          const isSelected = selected.includes(supermarket.id);
          return (
            <button
              key={supermarket.id}
              onClick={() => onToggle(supermarket.id)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-full border-2 transition-all duration-150
                ${isSelected
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }
              `}
            >
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: supermarket.color }}
              >
                {supermarket.logo}
              </span>
              <span className="font-medium text-sm">{supermarket.name}</span>
              {isSelected && <Check className="w-4 h-4 text-blue-600" />}
            </button>
          );
        })}
      </div>

      {selected.length > 0 && (
        <p className="mt-3 text-xs text-slate-500">
          {selected.length} supermarket{selected.length > 1 ? 's' : ''} selected
        </p>
      )}
    </div>
  );
};

export default SupermarketFilter;