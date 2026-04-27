import { useParams } from 'react-router';
import { foodDatabase } from '../data/foodDatabase';
import { useApp } from '../context/AppContext';
import { Crown } from 'lucide-react';

export function Compare() {
  const { id1, id2 } = useParams();
  const { dietaryPreferences } = useApp();

  const item1 = foodDatabase.find(i => i.id === id1);
  const item2 = foodDatabase.find(i => i.id === id2);

  if (!item1 || !item2) {
    return (
      <div className="min-h-screen bg-[#F2F4FC] pt-14 flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#71717A]">Items not found</p>
        </div>
      </div>
    );
  }

  const activePreferences = Object.entries(dietaryPreferences)
    .filter(([_, active]) => active)
    .map(([key]) => key);

  const matchingTags1 = item1.tags.filter(tag => activePreferences.includes(tag));
  const matchingTags2 = item2.tags.filter(tag => activePreferences.includes(tag));

  const score1 = item1.healthScore + (matchingTags1.length * 5);
  const score2 = item2.healthScore + (matchingTags2.length * 5);

  const winner = score1 > score2 ? 1 : score1 < score2 ? 2 : 0;

  const CompareItem = ({ item, itemNumber, isWinner }: { item: typeof item1, itemNumber: number, isWinner: boolean }) => {
    const matchingTags = itemNumber === 1 ? matchingTags1 : matchingTags2;
    const score = itemNumber === 1 ? score1 : score2;

    return (
      <div className={`bg-white border rounded-2xl p-6 ${isWinner ? 'border-[#0A5C29]' : 'border-[#1A1A1A]/10'}`}>
        {isWinner && (
          <div className="flex items-center gap-2 mb-4">
            <Crown className="w-5 h-5 text-[#D4A500]" />
            <span className="text-[#0A5C29] tracking-tight">Better Match</span>
          </div>
        )}
        <img
          src={item.image}
          alt={item.name}
          className="w-full aspect-square rounded-xl object-cover mb-4"
        />
        <h2 className="text-[#1A1A1A] tracking-tight mb-1">{item.name}</h2>
        <p className="text-[#71717A] text-sm mb-4">{item.brand}</p>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[#71717A]">Health Score</span>
            <span className="text-[#0A5C29] tracking-tight">{item.healthScore}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#71717A]">Preference Matches</span>
            <span className="text-[#0A5C29] tracking-tight">{matchingTags.length}/{activePreferences.length}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#71717A]">Total Score</span>
            <span className="text-[#0A5C29] tracking-tight">{score}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-[#1A1A1A]/10">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <div className="text-[#71717A]">Calories</div>
              <div className="text-[#1A1A1A]">{item.macros.calories}</div>
            </div>
            <div>
              <div className="text-[#71717A]">Protein</div>
              <div className="text-[#1A1A1A]">{item.macros.protein}g</div>
            </div>
            <div>
              <div className="text-[#71717A]">Carbs</div>
              <div className="text-[#1A1A1A]">{item.macros.carbs}g</div>
            </div>
            <div>
              <div className="text-[#71717A]">Sugars</div>
              <div className="text-[#1A1A1A]">{item.macros.sugars}g</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F2F4FC] pt-14">
      <div className="max-w-md mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-[#1A1A1A] tracking-wide">Compare Items</h1>
          <p className="text-[#71717A] text-sm mt-1">Based on your dietary preferences</p>
        </div>

        <div className="space-y-4">
          <CompareItem item={item1} itemNumber={1} isWinner={winner === 1} />
          <div className="flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-white border border-[#1A1A1A]/10 flex items-center justify-center">
              <span className="text-[#71717A]">VS</span>
            </div>
          </div>
          <CompareItem item={item2} itemNumber={2} isWinner={winner === 2} />
        </div>

        {winner === 0 && (
          <div className="mt-6 bg-white border border-[#1A1A1A]/10 rounded-xl p-4 text-center">
            <p className="text-[#71717A]">Both items are equally matched</p>
          </div>
        )}
      </div>
    </div>
  );
}
