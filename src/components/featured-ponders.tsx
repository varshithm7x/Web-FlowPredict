'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Clock, Users, DollarSign, TrendingUp } from 'lucide-react';
import { formatCurrency, formatTimeAgo } from '@/lib/utils';

// Mock data for featured ponders
const mockFeaturedPonders = [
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
      { id: '1', text: 'Yes, Bitcoin will reach $100,000', votes: 1247, totalAmount: 8420.25, isCorrect: undefined },
      { id: '2', text: 'No, Bitcoin will not reach $100,000', votes: 892, totalAmount: 7000.25, isCorrect: undefined }
    ],
    tags: ['crypto', 'bitcoin', 'price-prediction'],
    imageUrl: '/images/bitcoin.jpg',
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
      { id: '1', text: 'Democratic Candidate', votes: 1876, totalAmount: 15420.50, isCorrect: undefined },
      { id: '2', text: 'Republican Candidate', votes: 1654, totalAmount: 13330.25, isCorrect: undefined }
    ],
    tags: ['politics', 'election', 'usa'],
    imageUrl: '/images/election.jpg',
  },
  {
    id: '3',
    title: 'Will AI achieve AGI by 2030?',
    description: 'Will artificial general intelligence be achieved by any major tech company before 2030?',
    category: 'Technology',
    creator: '0x9876...1234',
    createdAt: new Date('2024-01-20'),
    endDate: new Date('2030-01-01'),
    status: 'active' as const,
    featured: true,
    juicedPool: true,
    totalPool: 12340.25,
    entryAmounts: [0.5, 1, 5],
    options: [
      { id: '1', text: 'Yes, AGI will be achieved by 2030', votes: 987, totalAmount: 6540.75, isCorrect: undefined },
      { id: '2', text: 'No, AGI will not be achieved by 2030', votes: 743, totalAmount: 5799.50, isCorrect: undefined }
    ],
    tags: ['ai', 'technology', 'future'],
    imageUrl: '/images/ai.jpg',
  },
];

export function FeaturedPonders() {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <div className="space-y-6">
      {/* Desktop Grid */}
      <div className="hidden lg:grid lg:grid-cols-3 gap-6">
        {mockFeaturedPonders.map((ponder) => (
          <FeaturedPonderCard key={ponder.id} ponder={ponder} />
        ))}
      </div>

      {/* Mobile Carousel */}
      <div className="lg:hidden">
        <div className="relative overflow-hidden">
          <div 
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {mockFeaturedPonders.map((ponder) => (
              <div key={ponder.id} className="w-full flex-shrink-0 px-2">
                <FeaturedPonderCard ponder={ponder} />
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center mt-4 space-x-2">
          {mockFeaturedPonders.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentSlide ? 'bg-blue-400' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function FeaturedPonderCard({ ponder }: { ponder: typeof mockFeaturedPonders[0] }) {
  const totalVotes = ponder.options.reduce((sum, option) => sum + option.votes, 0);
  const leadingOption = ponder.options.reduce((prev, current) => 
    prev.votes > current.votes ? prev : current
  );
  const leadingPercentage = totalVotes > 0 ? Math.round((leadingOption.votes / totalVotes) * 100) : 0;

  return (
    <Link href={`/ponders/${ponder.id}`}>
      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 border border-gray-700 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 group">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-medium text-blue-400 bg-blue-500/10 px-2 py-1 rounded-full">
              {ponder.category}
            </span>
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

        {/* Title */}
        <h3 className="text-lg font-bold text-white mb-3 line-clamp-2 group-hover:text-blue-300 transition-colors">
          {ponder.title}
        </h3>

        {/* Leading Option */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-300">Leading: {leadingOption.text}</span>
            <span className="text-sm font-medium text-blue-400">{leadingPercentage}%</span>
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
          <TrendingUp className="w-4 h-4 text-green-400" />
        </div>
      </div>
    </Link>
  );
}
