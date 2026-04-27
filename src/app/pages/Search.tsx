import { useState } from 'react';
import { useNavigate } from 'react-router';
import { foodDatabase } from '../data/foodDatabase';
import { ListItem } from '../components/ListItem';
import { Search as SearchIcon } from 'lucide-react';

export function Search() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const filteredItems = query.trim()
    ? foodDatabase.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.brand.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  return (
    <div className="min-h-screen bg-[#F2F4FC] pt-14">
      <div className="max-w-md mx-auto px-6 py-8">
        <div className="mb-6">
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71717A]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search food items..."
              className="w-full h-14 pl-12 pr-4 bg-white border border-[#1A1A1A]/10 rounded-xl text-[#1A1A1A] placeholder:text-[#71717A] focus:outline-none focus:border-[#0A5C29]/30"
              autoFocus
            />
          </div>
        </div>

        {query.trim() === '' ? (
          <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-12 text-center">
            <p className="text-[#71717A]">Enter a search term to find food items</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-12 text-center">
            <p className="text-[#71717A]">No items found for "{query}"</p>
          </div>
        ) : (
          <div>
            <div className="mb-4">
              <p className="text-[#71717A] text-sm px-1">{filteredItems.length} results</p>
            </div>
            <div className="space-y-3">
              {filteredItems.map((item) => (
                <ListItem
                  key={item.id}
                  item={item}
                  onSelect={() => navigate(`/product/${item.id}`)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
