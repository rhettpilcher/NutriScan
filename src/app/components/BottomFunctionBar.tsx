import { ReactNode } from 'react';

interface BottomFunctionBarProps {
  children: ReactNode;
}

export function BottomFunctionBar({ children }: BottomFunctionBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#F2F4FC] border-t border-[#1A1A1A]/10">
      <div className="max-w-md mx-auto px-6 py-4">
        {children}
      </div>
    </div>
  );
}
