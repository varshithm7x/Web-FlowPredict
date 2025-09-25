'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Layout } from '@/components/layout';
import { Search, Filter, TrendingUp, Clock, Users, DollarSign } from 'lucide-react';
import { formatCurrency, formatTimeAgo, cn } from '@/lib/utils';
import { CATEGORIES } from '@/lib/utils';

// Mock data combining featured and recent ponders
const mockPonders = [
  {
    id: '1',
    title: 'Will Bitcoin reach $100,000 by end of 2024?',
    description: 'With increasing institutional adoption and potential ETF approvals, will BTC hit the six-figure mark?',
    category: 'Finance',
    creator: '0x1234...5678',
    createdAt: new Date('2024-01-15'),
    endDate: new Date('2024-12-31'),
    status: 'active' as const,
    featured: true,
    juicedPool: true,
    totalPool: 15420.50,
    entryAmounts: [0.5, 1, 5],
    options: [
      { id: '1', text: 'Yes, Bitcoin will reach $100,000', votes: 1247, totalAmount: 8420.25 },
      { id: '2', text: 'No, Bitcoin will not reach $100,000', votes: 892, totalAmount: 7000.25 }
    ],
    tags: ['crypto', 'bitcoin', 'price-prediction'],
  },
  {
    id: '2',
    title: 'Next US President Election 2024',
    description: 'Who will win the 2024 United States Presidential Election?',
    category: 'Politics',
    creator: '0x8765...4321',
    createdAt: new Date('2024-02-01'),
    endDate: new Date('2024-11-05'),
    status: 'active' as const,
    featured: true,
    juicedPool: true,
    totalPool: 28750.75,
    entryAmounts: [0.5, 1, 5],
    options: [
      { id: '1', text: 'Democratic Candidate', votes: 1876, totalAmount: 15420.50 },
      { id: '2', text: 'Republican Candidate', votes: 1654, totalAmount: 13330.25 }
    ],
    tags: ['politics', 'election', 'usa'],
  },
  {
    id: '4',
    title: 'Will Tesla stock reach $300 by Q2 2024?',
    description: 'Tesla has been volatile lately. Will it hit $300 per share by the end of Q2?',
    category: 'Finance',
    creator: '0x1111...2222',
    createdAt: new Date('2024-03-10'),
    endDate: new Date('2024-06-30'),
    status: 'active' as const,
    featured: false,
    juicedPool: false,
    totalPool: 2840.50,
    entryAmounts: [0.5, 1, 5],
    options: [
      { id: '1', text: 'Yes', votes: 234, totalAmount: 1520.25 },
      { id: '2', text: 'No', votes: 187, totalAmount: 1320.25 }
    ],
    tags: ['tesla', 'stock', 'finance'],
  },
  {
    id: '5',
    title: 'Champions League Winner 2024',
    description: 'Which team will lift the Champions League trophy this season?',
    category: 'Sports',
    creator: '0x3333...4444',
    createdAt: new Date('2024-03-08'),
    endDate: new Date('2024-06-01'),
    status: 'active' as const,
    featured: false,
    juicedPool: false,
    totalPool: 1950.75,
    entryAmounts: [0.5, 1, 5],
    options: [
      { id: '1', text: 'Manchester City', votes: 156, totalAmount: 780.50 },
      { id: '2', text: 'Real Madrid', votes: 134, totalAmount: 670.25 },
      { id: '3', text: 'Bayern Munich', votes: 89, totalAmount: 445.00 },
      { id: '4', text: 'Other', votes: 43, totalAmount: 215.00 }
    ],
    tags: ['football', 'champions-league', 'sports'],
  },
  {
    id: '6',
    title: 'Will OpenAI release GPT-5 in 2024?',
    description: 'Rumors suggest GPT-5 might be released this year. What do you think?',
    category: 'Technology',
    creator: '0x5555...6666',
    createdAt: new Date('2024-03-05'),
    endDate: new Date('2024-12-31'),
    status: 'active' as const,
    featured: false,
    juicedPool: false,
    totalPool: 3240.25,
    entryAmounts: [0.5, 1, 5],
    options: [
      { id: '1', text: 'Yes, GPT-5 will be released in 2024', votes: 298, totalAmount: 1890.75 },
      { id: '2', text: 'No, GPT-5 will not be released in 2024', votes: 167, totalAmount: 1349.50 }
    ],
    tags: ['ai', 'openai', 'gpt'],
  },
];

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'pool-high', label: 'Highest Pool' },
  { value: 'pool-low', label: 'Lowest Pool' },
  { value: 'most-votes', label: 'Most Votes' },
  { value: 'ending-soon', label: 'Ending Soon' },
];

export default function PondersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);

  const filteredPonders = mockPonders
    .filter(ponder => {
      const matchesSearch = ponder.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           ponder.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           ponder.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'All' || ponder.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'oldest':
          return a.createdAt.getTime() - b.createdAt.getTime();
        case 'pool-high':
          return b.totalPool - a.totalPool;
        case 'pool-low':
          return a.totalPool - b.totalPool;
        case 'most-votes':
          const aVotes = a.options.reduce((sum, opt) => sum + opt.votes, 0);
          const bVotes = b.options.reduce((sum, opt) => sum + opt.votes, 0);
          return bVotes - aVotes;
        case 'ending-soon':
          return a.endDate.getTime() - b.endDate.getTime();
        default: // newest
          return b.createdAt.getTime() - a.createdAt.getTime();
      }
    });

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">All Ponders</h1>
          <p className="text-gray-400">
            Explore all prediction markets and find the ones that interest you most
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search ponders, tags, or categories..."
              className="w-full bg-gray-900/50 border border-gray-700 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  'flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors',
                  showFilters
                    ? 'bg-blue-500/20 border-blue-500 text-blue-400'
                    : 'bg-gray-900/50 border-gray-700 text-gray-400 hover:border-gray-600'
                )}
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
              </button>

              <div className="text-sm text-gray-400">
                {filteredPonders.length} ponder{filteredPonders.length !== 1 ? 's' : ''}
              </div>
            </div>

            <div className="flex items-center space-x-4">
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

          {/* Filter Options */}
          {showFilters && (
            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  >
                    <option value="All">All Categories</option>
                    {CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Ponders Grid */}
        <div className="space-y-6">
          {filteredPonders.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <TrendingUp className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No ponders found</p>
                <p className="text-sm">Try adjusting your search or filters</p>
              </div>
            </div>
          ) : (
            filteredPonders.map((ponder) => (
              <PonderCard key={ponder.id} ponder={ponder} />
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}

function PonderCard({ ponder }: { ponder: typeof mockPonders[0] }) {
  const totalVotes = ponder.options.reduce((sum, option) => sum + option.votes, 0);
  const leadingOption = ponder.options.reduce((prev, current) => 
    prev.votes > current.votes ? prev : current
  );
  const leadingPercentage = totalVotes > 0 ? Math.round((leadingOption.votes / totalVotes) * 100) : 0;

  return (
    <Link href={`/ponders/${ponder.id}`}>
      <div className={cn(
        'border rounded-2xl p-6 transition-all duration-300 hover:shadow-lg group',
        ponder.featured
          ? 'bg-gradient-to-br from-gray-900/80 to-gray-900/40 border-gray-700 hover:border-blue-500/50 hover:shadow-blue-500/10'
          : 'bg-gray-900/30 border-gray-800 hover:bg-gray-900/50 hover:border-gray-700'
      )}>
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-2 flex-wrap">
            <span className="text-xs font-medium text-blue-400 bg-blue-500/10 px-2 py-1 rounded-full">
              {ponder.category}
            </span>
            {ponder.featured && (
              <span className="text-xs font-medium text-purple-400 bg-purple-500/10 px-2 py-1 rounded-full">
                Featured
              </span>
            )}
            {ponder.juicedPool && (
              <span className="text-xs font-medium text-yellow-400 bg-yellow-500/10 px-2 py-1 rounded-full">
                🔥 Juiced
              </span>
            )}
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-white">{formatCurrency(ponder.totalPool)}</div>
            <div className="text-xs text-gray-400">Total Pool</div>
          </div>
        </div>

        {/* Content */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors line-clamp-2">
            {ponder.title}
          </h3>
          <p className="text-gray-400 text-sm line-clamp-2 mb-3">
            {ponder.description}
          </p>

          {/* Leading Option Progress */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-300 truncate">
                Leading: {leadingOption.text}
              </span>
              <span className="text-sm font-medium text-blue-400 ml-2">
                {leadingPercentage}%
              </span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${leadingPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-sm text-gray-400">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{totalVotes}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>Ends {formatTimeAgo(ponder.endDate)}</span>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              by {ponder.creator.slice(0, 6)}...{ponder.creator.slice(-4)}
            </div>
          </div>
        </div>

        {/* Tags */}
        {ponder.tags && ponder.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-800">
            {ponder.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs text-gray-400 bg-gray-800/50 px-2 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
            {ponder.tags.length > 3 && (
              <span className="text-xs text-gray-500">
                +{ponder.tags.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
