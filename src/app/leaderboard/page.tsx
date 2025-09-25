'use client';

import { useState } from 'react';
import { Layout } from '@/components/layout';
import { Trophy, Medal, Award, TrendingUp, Users, DollarSign, Target } from 'lucide-react';
import { formatCurrency, calculateAccuracy, truncateAddress } from '@/lib/utils';

// Mock leaderboard data
const mockLeaderboard = [
  {
    id: '1',
    address: '0x1234567890123456789012345678901234567890',
    username: 'CryptoProphet',
    avatar: '/avatars/1.jpg',
    totalWinnings: 15420.50,
    totalVotes: 234,
    correctVotes: 198,
    accuracy: 85,
    rank: 1,
    streak: 12,
    badges: ['top-predictor', 'crypto-expert', 'consistent-winner']
  },
  {
    id: '2',
    address: '0x2345678901234567890123456789012345678901',
    username: 'MarketMaster',
    avatar: '/avatars/2.jpg',
    totalWinnings: 12340.25,
    totalVotes: 189,
    correctVotes: 152,
    accuracy: 80,
    rank: 2,
    streak: 8,
    badges: ['finance-guru', 'consistent-winner']
  },
  {
    id: '3',
    address: '0x3456789012345678901234567890123456789012',
    username: 'TechVisionary',
    avatar: '/avatars/3.jpg',
    totalWinnings: 9876.75,
    totalVotes: 156,
    correctVotes: 117,
    accuracy: 75,
    rank: 3,
    streak: 5,
    badges: ['tech-expert', 'early-adopter']
  },
  {
    id: '4',
    address: '0x4567890123456789012345678901234567890123',
    username: 'SportsFanatic',
    avatar: '/avatars/4.jpg',
    totalWinnings: 8765.50,
    totalVotes: 298,
    correctVotes: 208,
    accuracy: 70,
    rank: 4,
    streak: 3,
    badges: ['sports-expert', 'volume-trader']
  },
  {
    id: '5',
    address: '0x5678901234567890123456789012345678901234',
    username: 'PoliticalPundit',
    avatar: '/avatars/5.jpg',
    totalWinnings: 7654.25,
    totalVotes: 167,
    correctVotes: 112,
    accuracy: 67,
    rank: 5,
    streak: 2,
    badges: ['politics-expert']
  },
  // Add more mock users...
  ...Array.from({ length: 15 }, (_, i) => ({
    id: `${i + 6}`,
    address: `0x${(i + 6).toString().repeat(40)}`,
    username: `User${i + 6}`,
    avatar: `/avatars/${i + 6}.jpg`,
    totalWinnings: Math.random() * 5000 + 1000,
    totalVotes: Math.floor(Math.random() * 200 + 50),
    correctVotes: Math.floor(Math.random() * 150 + 25),
    accuracy: Math.floor(Math.random() * 40 + 50),
    rank: i + 6,
    streak: Math.floor(Math.random() * 10),
    badges: ['participant']
  }))
];

const timeframes = [
  { value: 'all-time', label: 'All Time' },
  { value: 'monthly', label: 'This Month' },
  { value: 'weekly', label: 'This Week' },
  { value: 'daily', label: 'Today' },
];

const sortOptions = [
  { value: 'winnings', label: 'Total Winnings' },
  { value: 'accuracy', label: 'Accuracy' },
  { value: 'volume', label: 'Total Votes' },
  { value: 'streak', label: 'Win Streak' },
];

export default function LeaderboardPage() {
  const [timeframe, setTimeframe] = useState('all-time');
  const [sortBy, setSortBy] = useState('winnings');

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-400" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="text-gray-400 font-bold text-lg">#{rank}</span>;
    }
  };

  const getBadgeColor = (badge: string) => {
    const colors: Record<string, string> = {
      'top-predictor': 'bg-yellow-500/20 text-yellow-400',
      'crypto-expert': 'bg-orange-500/20 text-orange-400',
      'finance-guru': 'bg-green-500/20 text-green-400',
      'tech-expert': 'bg-blue-500/20 text-blue-400',
      'sports-expert': 'bg-red-500/20 text-red-400',
      'politics-expert': 'bg-purple-500/20 text-purple-400',
      'consistent-winner': 'bg-emerald-500/20 text-emerald-400',
      'early-adopter': 'bg-cyan-500/20 text-cyan-400',
      'volume-trader': 'bg-pink-500/20 text-pink-400',
      'participant': 'bg-gray-500/20 text-gray-400',
    };
    return colors[badge] || 'bg-gray-500/20 text-gray-400';
  };

  // Calculate platform stats
  const totalUsers = mockLeaderboard.length;
  const totalWinnings = mockLeaderboard.reduce((sum, user) => sum + user.totalWinnings, 0);
  const totalVotes = mockLeaderboard.reduce((sum, user) => sum + user.totalVotes, 0);
  const avgAccuracy = Math.round(mockLeaderboard.reduce((sum, user) => sum + user.accuracy, 0) / totalUsers);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Leaderboard</h1>
          <p className="text-gray-400">
            See how you rank against the best predictors on FlowPredict
          </p>
        </div>

        {/* Platform Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Total Users</p>
                <p className="text-2xl font-bold text-white">{totalUsers.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
            </div>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Total Winnings</p>
                <p className="text-2xl font-bold text-white">{formatCurrency(totalWinnings)}</p>
              </div>
              <div className="p-3 bg-green-500/10 rounded-lg">
                <DollarSign className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Total Votes</p>
                <p className="text-2xl font-bold text-white">{totalVotes.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-purple-500/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Avg Accuracy</p>
                <p className="text-2xl font-bold text-white">{avgAccuracy}%</p>
              </div>
              <div className="p-3 bg-yellow-500/10 rounded-lg">
                <Target className="w-6 h-6 text-yellow-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="flex items-center space-x-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Timeframe
              </label>
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              >
                {timeframes.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockLeaderboard.slice(0, 3).map((user, index) => (
              <div
                key={user.id}
                className={`relative bg-gradient-to-br border rounded-2xl p-6 text-center ${
                  index === 0
                    ? 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/30'
                    : index === 1
                    ? 'from-gray-500/20 to-gray-600/10 border-gray-500/30'
                    : 'from-amber-600/20 to-amber-700/10 border-amber-600/30'
                } ${index === 0 ? 'md:order-2' : index === 1 ? 'md:order-1' : 'md:order-3'}`}
              >
                {/* Rank Icon */}
                <div className="flex justify-center mb-4">
                  {getRankIcon(user.rank)}
                </div>

                {/* User Info */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {user.username}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {truncateAddress(user.address)}
                  </p>
                </div>

                {/* Stats */}
                <div className="space-y-3">
                  <div>
                    <p className="text-2xl font-bold text-white">
                      {formatCurrency(user.totalWinnings)}
                    </p>
                    <p className="text-gray-400 text-sm">Total Winnings</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-white font-semibold">{user.accuracy}%</p>
                      <p className="text-gray-400">Accuracy</p>
                    </div>
                    <div>
                      <p className="text-white font-semibold">{user.totalVotes}</p>
                      <p className="text-gray-400">Votes</p>
                    </div>
                  </div>

                  {user.streak > 0 && (
                    <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                      🔥 {user.streak} win streak
                    </div>
                  )}
                </div>

                {/* Badges */}
                <div className="flex flex-wrap justify-center gap-1 mt-4">
                  {user.badges.slice(0, 2).map((badge) => (
                    <span
                      key={badge}
                      className={`text-xs px-2 py-1 rounded-full ${getBadgeColor(badge)}`}
                    >
                      {badge.replace('-', ' ')}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Full Leaderboard */}
        <div className="bg-gray-900/30 border border-gray-800 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-800">
            <h2 className="text-xl font-bold text-white">Full Rankings</h2>
          </div>

          <div className="divide-y divide-gray-800">
            {mockLeaderboard.map((user) => (
              <div
                key={user.id}
                className="px-6 py-4 hover:bg-gray-900/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {/* Rank */}
                    <div className="w-12 flex justify-center">
                      {user.rank <= 3 ? (
                        getRankIcon(user.rank)
                      ) : (
                        <span className="text-gray-400 font-bold">#{user.rank}</span>
                      )}
                    </div>

                    {/* User Info */}
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="text-white font-semibold">
                          {user.username}
                        </h3>
                        {user.streak > 0 && (
                          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
                            🔥 {user.streak}
                          </span>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm">
                        {truncateAddress(user.address)}
                      </p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center space-x-8 text-right">
                    <div className="hidden sm:block">
                      <p className="text-white font-semibold">
                        {formatCurrency(user.totalWinnings)}
                      </p>
                      <p className="text-gray-400 text-sm">Winnings</p>
                    </div>

                    <div className="hidden md:block">
                      <p className="text-white font-semibold">{user.accuracy}%</p>
                      <p className="text-gray-400 text-sm">Accuracy</p>
                    </div>

                    <div className="hidden lg:block">
                      <p className="text-white font-semibold">{user.totalVotes}</p>
                      <p className="text-gray-400 text-sm">Votes</p>
                    </div>

                    <div className="sm:hidden">
                      <p className="text-white font-semibold">
                        {formatCurrency(user.totalWinnings)}
                      </p>
                      <p className="text-gray-400 text-sm">{user.accuracy}% accuracy</p>
                    </div>
                  </div>
                </div>

                {/* Badges */}
                {user.badges.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-3 ml-16">
                    {user.badges.slice(0, 3).map((badge) => (
                      <span
                        key={badge}
                        className={`text-xs px-2 py-1 rounded-full ${getBadgeColor(badge)}`}
                      >
                        {badge.replace('-', ' ')}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
