'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppKit } from '@reown/appkit/react';
import { useAccount, useDisconnect } from 'wagmi';
import { 
  Home, 
  Plus, 
  Trophy, 
  Bell, 
  User, 
  Wallet, 
  Menu, 
  X,
  TrendingUp,
  LogOut
} from 'lucide-react';
import { cn, truncateAddress } from '@/lib/utils';
import { useAppStore } from '@/store';

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Create', href: '/create', icon: Plus },
  { name: 'Ponders', href: '/ponders', icon: TrendingUp },
  { name: 'Leaderboard', href: '/leaderboard', icon: Trophy },
];

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { open } = useAppKit();
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { user, notifications, unreadCount } = useAppStore();

  const handleWalletClick = () => {
    if (isConnected) {
      open({ view: 'Account' });
    } else {
      open();
    }
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-black border-r border-gray-800 flex-col">
        <div className="p-6">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">FlowPredict</span>
          </Link>
        </div>

        <div className="flex-1 px-4">
          <ul className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200',
                      isActive 
                        ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                        : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="p-4 border-t border-gray-800">
          {isConnected ? (
            <div className="space-y-2">
              <button
                onClick={handleWalletClick}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left hover:bg-gray-800/50 transition-colors"
              >
                <Wallet className="w-5 h-5 text-green-400" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white">
                    {truncateAddress(address!)}
                  </div>
                  <div className="text-xs text-gray-400">
                    ${user?.balance.toFixed(2) || '0.00'} USDC
                  </div>
                </div>
              </button>
              
              <Link
                href="/profile"
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gray-800/50 transition-colors"
              >
                <User className="w-5 h-5 text-gray-400" />
                <span className="text-gray-400">Profile</span>
              </Link>

              <Link
                href="/notifications"
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gray-800/50 transition-colors relative"
              >
                <Bell className="w-5 h-5 text-gray-400" />
                <span className="text-gray-400">Notifications</span>
                {unreadCount > 0 && (
                  <span className="absolute right-4 top-3 w-2 h-2 bg-red-500 rounded-full"></span>
                )}
              </Link>

              <button
                onClick={() => disconnect()}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gray-800/50 transition-colors text-red-400"
              >
                <LogOut className="w-5 h-5" />
                <span>Disconnect</span>
              </button>
            </div>
          ) : (
            <button
              onClick={handleWalletClick}
              className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl transition-colors font-medium"
            >
              <Wallet className="w-5 h-5" />
              <span>Connect Wallet</span>
            </button>
          )}
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="lg:hidden">
        {/* Mobile Header */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-gray-800">
          <div className="flex items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold">FlowPredict</span>
            </Link>

            <div className="flex items-center space-x-2">
              {isConnected && (
                <Link
                  href="/notifications"
                  className="relative p-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </Link>
              )}
              
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-gray-400 hover:text-white transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden">
            <div className="fixed right-0 top-0 h-full w-80 bg-black border-l border-gray-800 pt-16">
              <div className="flex flex-col h-full">
                <div className="flex-1 px-4 py-6">
                  <ul className="space-y-2">
                    {navigation.map((item) => {
                      const Icon = item.icon;
                      const isActive = pathname === item.href;
                      
                      return (
                        <li key={item.name}>
                          <Link
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={cn(
                              'flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200',
                              isActive 
                                ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                                : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                            )}
                          >
                            <Icon className="w-5 h-5" />
                            <span className="font-medium">{item.name}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="p-4 border-t border-gray-800">
                  {isConnected ? (
                    <div className="space-y-2">
                      <button
                        onClick={() => {
                          handleWalletClick();
                          setMobileMenuOpen(false);
                        }}
                        className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left hover:bg-gray-800/50 transition-colors"
                      >
                        <Wallet className="w-5 h-5 text-green-400" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-white">
                            {truncateAddress(address!)}
                          </div>
                          <div className="text-xs text-gray-400">
                            ${user?.balance.toFixed(2) || '0.00'} USDC
                          </div>
                        </div>
                      </button>
                      
                      <Link
                        href="/profile"
                        onClick={() => setMobileMenuOpen(false)}
                        className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gray-800/50 transition-colors"
                      >
                        <User className="w-5 h-5 text-gray-400" />
                        <span className="text-gray-400">Profile</span>
                      </Link>

                      <button
                        onClick={() => {
                          disconnect();
                          setMobileMenuOpen(false);
                        }}
                        className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gray-800/50 transition-colors text-red-400"
                      >
                        <LogOut className="w-5 h-5" />
                        <span>Disconnect</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        handleWalletClick();
                        setMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl transition-colors font-medium"
                    >
                      <Wallet className="w-5 h-5" />
                      <span>Connect Wallet</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 z-30 bg-black/90 backdrop-blur-md border-t border-gray-800 lg:hidden">
          <div className="flex items-center justify-around px-2 py-2">
            {navigation.slice(0, 4).map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-colors',
                    isActive 
                      ? 'text-blue-400' 
                      : 'text-gray-400 hover:text-white'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
