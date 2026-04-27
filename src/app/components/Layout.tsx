import { Outlet } from 'react-router';
import { TopNavbar } from './TopNavbar';

export function Layout() {
  return (
    <div className="min-h-screen bg-[#F2F4FC]">
      <TopNavbar />
      <Outlet />
    </div>
  );
}
