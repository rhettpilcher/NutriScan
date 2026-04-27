import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { ListItem } from '../components/ListItem';
import { BottomFunctionBar } from '../components/BottomFunctionBar';

export function RecentlyViewed() {
  const navigate = useNavigate();
  const { recentlyViewed } = useApp();
  const [compareMode, setCompareMode] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const handleSelectItem = (itemId: string) => {
    if (!compareMode) {
      navigate(`/product/${itemId}`);
      return;
    }

    setSelectedItems(prev => {
      if (prev.includes(itemId)) {
        return prev.filter(id => id !== itemId);
      }
      if (prev.length < 2) {
        return [...prev, itemId];
      }
      return [prev[1], itemId];
    });
  };

  const handleCompare = () => {
    if (selectedItems.length === 2) {
      navigate(`/compare/${selectedItems[0]}/${selectedItems[1]}`);
    }
  };

  const toggleCompareMode = () => {
    setCompareMode(!compareMode);
    setSelectedItems([]);
  };

  return (
    <div className="min-h-screen bg-[#F2F4FC] pt-14 pb-24">
      <div className="max-w-md mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-[#1A1A1A] tracking-wide">Recently Viewed</h1>
          <p className="text-[#71717A] text-sm mt-1">{recentlyViewed.length} items</p>
        </div>

        {recentlyViewed.length === 0 ? (
          <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-12 text-center">
            <p className="text-[#71717A]">No recently viewed items</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentlyViewed.map((item) => (
              <ListItem
                key={item.id}
                item={item}
                showAddButton={!compareMode}
                onSelect={() => handleSelectItem(item.id)}
                isSelected={selectedItems.includes(item.id)}
              />
            ))}
          </div>
        )}
      </div>

      <BottomFunctionBar>
        {compareMode ? (
          <div className="flex items-center gap-3">
            <button
              onClick={toggleCompareMode}
              className="px-6 h-12 bg-white border border-[#1A1A1A]/10 rounded-xl text-[#1A1A1A] hover:bg-[#F5F5F7] transition-colors tracking-tight"
            >
              Cancel
            </button>
            <button
              onClick={handleCompare}
              disabled={selectedItems.length !== 2}
              className={`flex-1 h-12 rounded-xl transition-colors tracking-tight ${
                selectedItems.length === 2
                  ? 'bg-[#0A5C29] text-white hover:bg-[#0A5C29]/90'
                  : 'bg-[#F5F5F7] text-[#71717A] cursor-not-allowed'
              }`}
            >
              Compare {selectedItems.length}/2 Selected
            </button>
          </div>
        ) : (
          <button
            onClick={toggleCompareMode}
            disabled={recentlyViewed.length < 2}
            className={`w-full h-12 rounded-xl transition-colors tracking-tight ${
              recentlyViewed.length >= 2
                ? 'bg-[#0A5C29] text-white hover:bg-[#0A5C29]/90'
                : 'bg-[#F5F5F7] text-[#71717A] cursor-not-allowed'
            }`}
          >
            Compare Items
          </button>
        )}
      </BottomFunctionBar>
    </div>
  );
}
