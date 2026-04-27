import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { BottomFunctionBar } from '../components/BottomFunctionBar';
import { Trash2, Check } from 'lucide-react';

export function ShoppingList() {
  const navigate = useNavigate();
  const { shoppingList, markAsPurchased, removeFromShoppingList, clearShoppingList } = useApp();

  return (
    <div className="min-h-screen bg-[#F2F4FC] pt-14 pb-24">
      <div className="max-w-md mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-[#1A1A1A] tracking-wide">Shopping List</h1>
          <p className="text-[#71717A] text-sm mt-1">{shoppingList.length} items</p>
        </div>

        {shoppingList.length === 0 ? (
          <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-12 text-center">
            <p className="text-[#71717A]">Your shopping list is empty</p>
          </div>
        ) : (
          <div className="space-y-3">
            {shoppingList.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#1A1A1A]/10 rounded-xl p-4"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover cursor-pointer"
                    onClick={() => navigate(`/product/${item.id}`)}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[#1A1A1A] tracking-tight truncate">{item.name}</h3>
                    <p className="text-[#71717A] text-sm mt-0.5">{item.brand}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <button
                        onClick={() => markAsPurchased(item.id)}
                        className="px-4 py-2 bg-[#0A5C29] text-white rounded-lg text-sm hover:bg-[#0A5C29]/90 transition-colors flex items-center gap-2"
                      >
                        <Check className="w-4 h-4" />
                        <span>Purchased</span>
                      </button>
                      <button
                        onClick={() => removeFromShoppingList(item.id)}
                        className="px-4 py-2 bg-[#F5F5F7] text-[#1A1A1A] rounded-lg text-sm hover:bg-[#1A1A1A]/10 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomFunctionBar>
        <button
          onClick={clearShoppingList}
          disabled={shoppingList.length === 0}
          className={`w-full h-12 rounded-xl flex items-center justify-center gap-2 transition-colors ${
            shoppingList.length === 0
              ? 'bg-[#F5F5F7] text-[#71717A] cursor-not-allowed'
              : 'bg-white border border-[#1A1A1A]/10 text-[#1A1A1A] hover:border-red-500/30 hover:text-red-600'
          }`}
        >
          <Trash2 className="w-5 h-5" />
          <span className="tracking-tight">Clear List</span>
        </button>
      </BottomFunctionBar>
    </div>
  );
}
