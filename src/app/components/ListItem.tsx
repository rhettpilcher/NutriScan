import { FoodItem } from '../data/foodDatabase';
import { useApp } from '../context/AppContext';
import { Plus, Check } from 'lucide-react';

interface ListItemProps {
  item: FoodItem;
  showAddButton?: boolean;
  onSelect?: () => void;
  isSelected?: boolean;
}

export function ListItem({ item, showAddButton = true, onSelect, isSelected }: ListItemProps) {
  const { addToShoppingList, shoppingList } = useApp();
  const isInList = shoppingList.some(i => i.id === item.id);

  const handleAddToList = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isInList) {
      addToShoppingList(item);
    }
  };

  return (
    <div
      onClick={onSelect}
      className={`bg-white border border-[#1A1A1A]/10 rounded-xl p-4 flex items-center gap-4 transition-all ${
        onSelect ? 'cursor-pointer hover:border-[#0A5C29]/30' : ''
      } ${isSelected ? 'border-[#0A5C29] bg-[#0A5C29]/5' : ''}`}
    >
      <img
        src={item.image}
        alt={item.name}
        className="w-16 h-16 rounded-lg object-cover"
      />
      <div className="flex-1 min-w-0">
        <h3 className="text-[#1A1A1A] tracking-tight truncate">{item.name}</h3>
        <p className="text-[#71717A] text-sm mt-0.5">{item.brand}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <div className="text-[#0A5C29] tracking-tight">{item.healthScore}</div>
          <div className="text-[#71717A] text-xs">Score</div>
        </div>
        {showAddButton && (
          <button
            onClick={handleAddToList}
            disabled={isInList}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
              isInList
                ? 'bg-[#0A5C29] text-white'
                : 'bg-[#F5F5F7] text-[#1A1A1A] hover:bg-[#0A5C29]/10'
            }`}
          >
            {isInList ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          </button>
        )}
      </div>
    </div>
  );
}
