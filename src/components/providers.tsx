'use client';

import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createAppKit } from '@reown/appkit/react';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';
import { mainnet, arbitrum, polygon, base } from '@reown/appkit/networks';
import { cookieStorage, createStorage } from 'wagmi';
import { http } from 'viem';

// Create a query client
const queryClient = new QueryClient();

// Get projectId from environment variable
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'your-project-id';

// Create Wagmi adapter
const wagmiAdapter = new WagmiAdapter({
  storage: createStorage({
    storage: cookieStorage
  }),
  ssr: true,
  projectId,
  networks: [mainnet, arbitrum, polygon, base],
  transports: {
    [mainnet.id]: http(),
    [arbitrum.id]: http(),
    [polygon.id]: http(),
    [base.id]: http(),
  }
});

// Create modal
createAppKit({
  adapters: [wagmiAdapter],
  projectId,
  networks: [mainnet, arbitrum, polygon, base],
  defaultNetwork: base,
  metadata: {
    name: 'FlowPredict',
    description: 'Prediction & Voting Platform',
    url: 'https://flowpredict.app',
    icons: ['https://flowpredict.app/icon.png']
  },
  features: {
    analytics: true,
    email: false,
    socials: ['google', 'x', 'github', 'discord'],
    emailShowWallets: false
  }
});

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  );
}
