import type { ReactNode } from 'react';
import MainNavBar from '../components/navBars/MainNavBar';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="w-full h-full">
      <MainNavBar />
      <main className="pt-16">{children}</main>
    </div>
  );
};

export default Layout;
