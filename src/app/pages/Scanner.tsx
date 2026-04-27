import { useNavigate } from 'react-router';
import { BottomFunctionBar } from '../components/BottomFunctionBar';
import { Search, Clock, ShoppingBag, ScanLine } from 'lucide-react';
import { foodDatabase } from '../data/foodDatabase';
import { useApp } from '../context/AppContext';

export function Scanner() {
  const navigate = useNavigate();
  const { addToRecentlyViewed } = useApp();

  const handleScan = () => {
    const randomItem = foodDatabase[Math.floor(Math.random() * foodDatabase.length)];
    addToRecentlyViewed(randomItem);
    navigate(`/product/${randomItem.id}`);
  };

  return (
    <div className="min-h-screen bg-[#F2F4FC] pt-14 pb-24">
      <div className="max-w-md mx-auto px-6 flex flex-col items-center justify-center" style={{ minHeight: 'calc(100vh - 160px)' }}>
        <div className="relative w-full max-w-xs aspect-square">
          <div className="absolute inset-0 bg-white rounded-3xl border border-[#1A1A1A]/10 flex items-center justify-center">
            <div className="text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-2xl bg-[#F5F5F7] flex items-center justify-center">
                <ScanLine className="w-16 h-16 text-[#71717A]" />
              </div>
              <button
                onClick={handleScan}
                className="px-8 py-3 bg-[#0A5C29] text-white rounded-xl hover:bg-[#0A5C29]/90 transition-colors tracking-tight"
              >
                Tap to Scan
              </button>
            </div>
          </div>
          <div className="absolute -inset-4 border-2 border-[#0A5C29]/20 rounded-[2rem] pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-1 bg-[#0A5C29] rounded-full" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-16 h-1 bg-[#0A5C29] rounded-full" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-1 h-16 bg-[#0A5C29] rounded-full" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-1 h-16 bg-[#0A5C29] rounded-full" />
        </div>
        <p className="mt-8 text-[#71717A] text-center tracking-wide">
          Position barcode within frame
        </p>
      </div>

      <BottomFunctionBar>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/search')}
            className="flex-1 h-12 bg-white border border-[#1A1A1A]/10 rounded-xl flex items-center justify-center gap-2 hover:border-[#0A5C29]/30 transition-colors"
          >
            <Search className="w-5 h-5 text-[#1A1A1A]" />
            <span className="text-[#1A1A1A] tracking-tight">Search</span>
          </button>
          <button
            onClick={() => navigate('/recently-viewed')}
            className="flex-1 h-12 bg-white border border-[#1A1A1A]/10 rounded-xl flex items-center justify-center gap-2 hover:border-[#0A5C29]/30 transition-colors"
          >
            <Clock className="w-5 h-5 text-[#1A1A1A]" />
            <span className="text-[#1A1A1A] tracking-tight">Recent</span>
          </button>
          <button
            onClick={() => navigate('/shopping-list')}
            className="flex-1 h-12 bg-white border border-[#1A1A1A]/10 rounded-xl flex items-center justify-center gap-2 hover:border-[#0A5C29]/30 transition-colors"
          >
            <ShoppingBag className="w-5 h-5 text-[#1A1A1A]" />
            <span className="text-[#1A1A1A] tracking-tight">List</span>
          </button>
        </div>
      </BottomFunctionBar>
    </div>
  );
}
