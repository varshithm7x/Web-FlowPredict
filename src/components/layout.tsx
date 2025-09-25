'use client';

import { Navigation } from './navigation';

interface LayoutProps {
  children: React.ReactNode;
  showNavigation?: boolean;
}

export function Layout({ children, showNavigation = true }: LayoutProps) {
  return (
    <div className="min-h-screen bg-black text-white">
      {showNavigation && <Navigation />}
      
      <main className={`${showNavigation ? 'lg:ml-64' : ''} min-h-screen`}>
        <div className={`${showNavigation ? 'pt-16 pb-20 lg:pt-0 lg:pb-0' : ''}`}>
          {children}
        </div>
      </main>
    </div>
  );
}
