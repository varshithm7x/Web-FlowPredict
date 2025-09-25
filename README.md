# FlowPredict - Prediction & Voting Platform

A modern, decentralized prediction market platform built for the Forte Hacks hackathon. Users can create and vote on predictions, earn rewards, and compete on the leaderboard.

## 🚀 Features

### Core Functionality
- **Create Predictions**: Users can create "ponders" with multiple options and customizable entry amounts
- **Voting System**: Support for both paid votes (with USDC) and free votes
- **Wallet Integration**: Secure wallet connection using Reown AppKit (formerly Web3Modal)
- **Leaderboard**: Track user accuracy, winnings, and rankings
- **Comments & Interactions**: Full commenting system with likes and replies

### Key Features
- **Featured Ponders**: Highlighted predictions with "juiced" pools for increased engagement
- **Multiple Entry Amounts**: $0.50, $1, and $5 entry options
- **Free Voting**: Vote without affecting the prize pool
- **Real-time Updates**: Live voting results and pool updates
- **Responsive Design**: Clean, X-type UI that works on all devices
- **User Profiles**: Comprehensive user statistics and voting history

### Security & Anti-Collusion
- Wallet-based authentication
- Vote immutability once cast
- Transparent pool distribution
- User verification through wallet connections

## 🛠 Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS with custom dark theme
- **Wallet Integration**: Reown AppKit, Wagmi, Viem
- **State Management**: Zustand with persistence
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Animations**: Framer Motion
- **Date Handling**: date-fns

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Web\ FlowPredict
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file with:
   ```bash
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your-project-id-here
   ```
   Get your project ID from [WalletConnect Cloud](https://cloud.walletconnect.com/)

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

### For Voters
1. **Connect Wallet**: Use the "Connect Wallet" button to link your Web3 wallet
2. **Browse Ponders**: Explore featured and recent predictions
3. **Vote**: Choose your prediction and entry amount (or vote for free)
4. **Track Results**: Monitor your votes and winnings in your profile
5. **Engage**: Comment on predictions and interact with the community

### For Creators
1. **Create Ponder**: Use the "Create" page to set up new predictions
2. **Set Parameters**: Define options, entry amounts, end date, and tags
3. **Share**: Promote your ponder to get more participants
4. **Monitor**: Track votes and engagement on your predictions

## 🏗 Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── create/            # Ponder creation page
│   ├── ponders/           # Ponders listing and detail pages
│   ├── leaderboard/       # User rankings
│   ├── profile/           # User profile management
│   └── notifications/     # User notifications
├── components/            # Reusable React components
│   ├── layout.tsx         # Main layout wrapper
│   ├── navigation.tsx     # Navigation sidebar
│   ├── providers.tsx      # Wallet and query providers
│   ├── voting-interface.tsx # Voting UI component
│   └── comment-section.tsx # Comments and replies
├── lib/                   # Utility functions
├── store/                 # Zustand state management
├── types/                 # TypeScript type definitions
└── hooks/                 # Custom React hooks
```

## 🎨 Design System

The app uses a clean, X-type dark theme with:
- **Primary Colors**: Blue (#1d9bf0) and Purple gradients
- **Background**: Pure black with gray overlays
- **Typography**: Geist Sans font family
- **Components**: Rounded corners, subtle borders, hover effects
- **Responsive**: Mobile-first design with desktop enhancements

## 🔮 Future Enhancements

- **Backend Integration**: Real-time data with WebSocket connections
- **Smart Contracts**: On-chain voting and automatic payouts
- **Advanced Analytics**: Detailed statistics and prediction insights
- **Social Features**: User following, prediction sharing
- **Mobile App**: Native iOS and Android applications
- **AI Integration**: Prediction suggestions and market analysis

## 🤝 Contributing

This project was built for the Forte Hacks hackathon. Contributions and improvements are welcome!

## 📄 License

MIT License - see LICENSE file for details

## 🏆 Hackathon

Built for [Forte Hacks 2024](https://www.hackquest.io/hackathons/Forte-Hacks) - showcasing the future of decentralized prediction markets.

---

**FlowPredict** - Where predictions meet rewards! 🎯