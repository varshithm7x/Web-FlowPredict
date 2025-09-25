'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Layout } from '@/components/layout';
import { 
  User, 
  Wallet, 
  Trophy, 
  TrendingUp, 
  Target,
  History,
  Settings,
  Edit3,
  DollarSign,
  Calendar,
  Award
} from 'lucide-react';
import { formatCurrency, formatTimeAgo, truncateAddress } from '@/lib/utils';
import toast from 'react-hot-toast';

// Mock user data
const mockUserData = {
  username: 'CryptoProphet',
  avatar: '/avatars/user.jpg',
  joinedAt: new Date('2024-01-15'),
  bio: 'Blockchain enthusiast and prediction market expert. Specializing in crypto and finance predictions.',
  stats: {
    totalWinnings: 15420.50,
    totalVotes: 234,
    correctVotes: 198,
    accuracy: 85,
    rank: 1,
    streak: 12,
    badges: ['top-predictor', 'crypto-expert', 'consistent-winner']
  },
  recentVotes: [
    {
      id: '1',
      ponderId: '1',
      ponderTitle: 'Will Bitcoin reach $100,000 by end of 2024?',
      option: 'Yes, Bitcoin will reach $100,000',
      amount: 5,
      isFree: false,
      createdAt: new Date('2024-03-10'),
      status: 'active',
      currentWinning: true
    },
    {
      id: '2',
      ponderId: '2',
      ponderTitle: 'Next US President Election 2024',
      option: 'Democratic Candidate',
      amount: 1,
      isFree: false,
      createdAt: new Date('2024-03-08'),
      status: 'active',
      currentWinning: true
    },
    {
      id: '3',
      ponderId: '4',
      ponderTitle: 'Will Tesla stock reach $300 by Q2 2024?',
      option: 'No',
      amount: 0,
      isFree: true,
      createdAt: new Date('2024-03-05'),
      status: 'active',
      currentWinning: false
    }
  ]
};

export default function ProfilePage() {
  const { address, isConnected } = useAccount();
  const [userData, setUserData] = useState(mockUserData);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    username: userData.username,
    bio: userData.bio
  });

  const handleSaveProfile = () => {
    setUserData(prev => ({
      ...prev,
      username: editForm.username,
      bio: editForm.bio
    }));
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  if (!isConnected) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-12">
            <Wallet className="w-16 h-16 mx-auto mb-6 text-gray-400" />
            <h1 className="text-2xl font-bold text-white mb-4">Connect Your Wallet</h1>
            <p className="text-gray-400 mb-8">
              Connect your wallet to view and manage your profile
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  const getBadgeColor = (badge: string) => {
    const colors: Record<string, string> = {
      'top-predictor': 'bg-yellow-500/20 text-yellow-400',
      'crypto-expert': 'bg-orange-500/20 text-orange-400',
      'consistent-winner': 'bg-emerald-500/20 text-emerald-400',
    };
    return colors[badge] || 'bg-gray-500/20 text-gray-400';
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center space-x-6 mb-6 lg:mb-0">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl">
                {userData.username[0].toUpperCase()}
              </div>
              
              <div className="flex-1">
                {isEditing ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editForm.username}
                      onChange={(e) => setEditForm(prev => ({ ...prev, username: e.target.value }))}
                      className="text-2xl font-bold bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white"
                      maxLength={20}
                    />
                    <textarea
                      value={editForm.bio}
                      onChange={(e) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-gray-300 resize-none"
                      maxLength={200}
                      rows={3}
                    />
                  </div>
                ) : (
                  <div>
                    <h1 className="text-3xl font-bold text-white mb-2">{userData.username}</h1>
                    <p className="text-gray-400 mb-3">{truncateAddress(address!)}</p>
                    <p className="text-gray-300 mb-4">{userData.bio}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>Joined {formatTimeAgo(userData.joinedAt)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Trophy className="w-4 h-4 text-yellow-400" />
                        <span>Rank #{userData.stats.rank}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {isEditing ? (
                <>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveProfile}
                    className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                  >
                    Save Changes
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-gray-800">
            {userData.stats.badges.map((badge) => (
              <span
                key={badge}
                className={`px-3 py-1 rounded-full text-sm font-medium ${getBadgeColor(badge)}`}
              >
                <Award className="w-4 h-4 inline mr-1" />
                {badge.replace('-', ' ')}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Stats */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>Statistics</span>
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Total Winnings</span>
                  <span className="text-green-400 font-bold">
                    {formatCurrency(userData.stats.totalWinnings)}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Accuracy</span>
                  <span className="text-blue-400 font-bold">{userData.stats.accuracy}%</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Total Votes</span>
                  <span className="text-white font-bold">{userData.stats.totalVotes}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Correct Votes</span>
                  <span className="text-white font-bold">{userData.stats.correctVotes}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Win Streak</span>
                  <span className="text-yellow-400 font-bold">
                    🔥 {userData.stats.streak}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>Quick Actions</span>
              </h2>
              
              <div className="space-y-3">
                <button className="w-full flex items-center space-x-3 px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-left">
                  <Wallet className="w-5 h-5 text-green-400" />
                  <span className="text-white">Manage Wallet</span>
                </button>
                
                <button className="w-full flex items-center space-x-3 px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-left">
                  <History className="w-5 h-5 text-blue-400" />
                  <span className="text-white">View History</span>
                </button>
                
                <button className="w-full flex items-center space-x-3 px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-left">
                  <Settings className="w-5 h-5 text-gray-400" />
                  <span className="text-white">Settings</span>
                </button>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
                <History className="w-5 h-5" />
                <span>Recent Votes</span>
              </h2>
              
              <div className="space-y-4">
                {userData.recentVotes.map((vote) => (
                  <div
                    key={vote.id}
                    className="border border-gray-800 rounded-xl p-4 hover:bg-gray-800/30 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-white font-medium mb-1 line-clamp-1">
                          {vote.ponderTitle}
                        </h3>
                        <p className="text-gray-400 text-sm mb-2">
                          Voted: "{vote.option}"
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>{formatTimeAgo(vote.createdAt)}</span>
                          <span>•</span>
                          <span className="flex items-center space-x-1">
                            {vote.isFree ? (
                              <span className="text-blue-400">Free Vote</span>
                            ) : (
                              <>
                                <DollarSign className="w-3 h-3" />
                                <span>{formatCurrency(vote.amount)}</span>
                              </>
                            )}
                          </span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className={`px-2 py-1 rounded text-xs font-medium ${
                          vote.currentWinning 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {vote.currentWinning ? 'Winning' : 'Losing'}
                        </div>
                        <div className="text-gray-400 text-xs mt-1 capitalize">
                          {vote.status}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="text-center mt-6">
                <button className="px-6 py-2 text-blue-400 hover:text-blue-300 transition-colors">
                  View All Activity →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
