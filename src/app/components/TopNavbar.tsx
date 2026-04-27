import { useNavigate, useLocation } from 'react-router';
import { ChevronLeft, User } from 'lucide-react';

export function TopNavbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isScanner = location.pathname === '/';

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[#F2F4FC] border-b border-[#1A1A1A]/10">
      <div className="max-w-md mx-auto px-6 h-14 flex items-center justify-between">
        {!isScanner && (
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center w-10 h-10 -ml-2 hover:bg-[#1A1A1A]/5 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-[#1A1A1A]" />
          </button>
        )}
        <div className="flex-1" />
        <button
          onClick={() => navigate('/profile')}
          className="flex items-center justify-center w-10 h-10 -mr-2 hover:bg-[#1A1A1A]/5 rounded-lg transition-colors"
        >
          <User className="w-5 h-5 text-[#1A1A1A]" />
        </button>
      </div>
    </div>
  );
}
