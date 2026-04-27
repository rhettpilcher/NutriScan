import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Scanner } from './pages/Scanner';
import { Profile } from './pages/Profile';
import { ShoppingList } from './pages/ShoppingList';
import { RecentlyViewed } from './pages/RecentlyViewed';
import { Search } from './pages/Search';
import { ProductResults } from './pages/ProductResults';
import { Compare } from './pages/Compare';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Scanner },
      { path: 'profile', Component: Profile },
      { path: 'shopping-list', Component: ShoppingList },
      { path: 'recently-viewed', Component: RecentlyViewed },
      { path: 'search', Component: Search },
      { path: 'product/:id', Component: ProductResults },
      { path: 'compare/:id1/:id2', Component: Compare },
    ],
  },
]);
