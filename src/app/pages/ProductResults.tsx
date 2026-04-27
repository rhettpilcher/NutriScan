import { useParams, useNavigate } from 'react-router';
import { foodDatabase } from '../data/foodDatabase';
import { useApp } from '../context/AppContext';
import { BottomFunctionBar } from '../components/BottomFunctionBar';
import { useEffect } from 'react';

export function ProductResults() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToShoppingList, addToRecentlyViewed, dietaryPreferences, shoppingList } = useApp();

  const item = foodDatabase.find(i => i.id === id);

  useEffect(() => {
    if (item) {
      addToRecentlyViewed(item);
    }
  }, [item, addToRecentlyViewed]);

  if (!item) {
    return (
      <div className="min-h-screen bg-[#F2F4FC] pt-14 flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#71717A]">Product not found</p>
        </div>
      </div>
    );
  }

  const isInList = shoppingList.some(i => i.id === item.id);

  const activePreferences = Object.entries(dietaryPreferences)
    .filter(([_, active]) => active)
    .map(([key]) => key);

  const matchingTags = item.tags.filter(tag => activePreferences.includes(tag));
  const compatibilityScore = activePreferences.length > 0
    ? Math.round((matchingTags.length / activePreferences.length) * 100)
    : 100;

  const alternatives = foodDatabase
    .filter(i => i.id !== item.id && i.category === item.category)
    .slice(0, 3);

  const scoreColor = item.healthScore >= 80 ? '#0A5C29' : item.healthScore >= 60 ? '#D4A500' : '#8B0000';

  return (
    <div className="min-h-screen bg-[#F2F4FC] pt-14 pb-24">
      <div className="max-w-md mx-auto px-6 py-8">
        <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-6 mb-6">
          <img
            src={item.image}
            alt={item.name}
            className="w-full aspect-square rounded-xl object-cover mb-6"
          />
          <h1 className="text-[#1A1A1A] tracking-tight mb-1">{item.name}</h1>
          <p className="text-[#71717A]">{item.brand}</p>
        </div>

        <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-center mb-6">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="#F5F5F7"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke={scoreColor}
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${(item.healthScore / 100) * 352} 352`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-[#1A1A1A] tracking-tight" style={{ fontSize: '2rem' }}>
                  {item.healthScore}
                </div>
                <div className="text-[#71717A] text-sm">Health Score</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-6 mb-6">
          <h3 className="text-[#1A1A1A] tracking-tight mb-4">Overview</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[#71717A]">Preference Match</span>
              <span className="text-[#0A5C29] tracking-tight">{compatibilityScore}%</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {item.tags.map(tag => (
                <span
                  key={tag}
                  className={`px-3 py-1 rounded-lg text-sm ${
                    matchingTags.includes(tag)
                      ? 'bg-[#0A5C29]/10 text-[#0A5C29]'
                      : 'bg-[#F5F5F7] text-[#71717A]'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-6 mb-6">
          <h3 className="text-[#1A1A1A] tracking-tight mb-4">Key Aspects</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Calories', value: `${item.macros.calories} kcal` },
              { label: 'Protein', value: `${item.macros.protein}g` },
              { label: 'Carbs', value: `${item.macros.carbs}g` },
              { label: 'Sugars', value: `${item.macros.sugars}g` },
              { label: 'Fats', value: `${item.macros.fats}g` },
              { label: 'Fiber', value: `${item.macros.fiber}g` },
            ].map(({ label, value }) => (
              <div key={label} className="bg-[#F5F5F7] rounded-lg p-3">
                <div className="text-[#71717A] text-sm">{label}</div>
                <div className="text-[#1A1A1A] tracking-tight mt-1">{value}</div>
              </div>
            ))}
          </div>
        </div>

        {alternatives.length > 0 && (
          <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-6">
            <h3 className="text-[#1A1A1A] tracking-tight mb-4">Similar Items</h3>
            <div className="grid grid-cols-3 gap-3">
              {alternatives.map(alt => (
                <div
                  key={alt.id}
                  onClick={() => navigate(`/product/${alt.id}`)}
                  className="cursor-pointer group"
                >
                  <img
                    src={alt.image}
                    alt={alt.name}
                    className="w-full aspect-square rounded-lg object-cover mb-2 group-hover:opacity-80 transition-opacity"
                  />
                  <div className="text-[#1A1A1A] text-xs truncate">{alt.name}</div>
                  <div className="text-[#0A5C29] text-xs">{alt.healthScore}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <BottomFunctionBar>
        <button
          onClick={() => {
            if (!isInList) {
              addToShoppingList(item);
            }
          }}
          className={`w-full h-12 rounded-xl transition-colors tracking-tight ${
            isInList
              ? 'bg-[#F5F5F7] text-[#71717A] cursor-not-allowed'
              : 'bg-[#0A5C29] text-white hover:bg-[#0A5C29]/90'
          }`}
        >
          {isInList ? 'Added to Shopping List' : 'Add to Shopping List'}
        </button>
      </BottomFunctionBar>
    </div>
  );
}
