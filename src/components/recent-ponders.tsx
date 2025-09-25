'use client';

import Link from 'next/link';
import { Clock, Users, DollarSign, MessageCircle, Heart } from 'lucide-react';
import { formatCurrency, formatTimeAgo } from '@/lib/utils';

// Mock data for recent ponders
const mockRecentPonders = [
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
      { id: '1', text: 'Yes', votes: 234, totalAmount: 1520.25, isCorrect: undefined },
      { id: '2', text: 'No', votes: 187, totalAmount: 1320.25, isCorrect: undefined }
    ],
    tags: ['tesla', 'stock', 'finance'],
    comments: 45,
    likes: 128,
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
      { id: '1', text: 'Manchester City', votes: 156, totalAmount: 780.50, isCorrect: undefined },
      { id: '2', text: 'Real Madrid', votes: 134, totalAmount: 670.25, isCorrect: undefined },
      { id: '3', text: 'Bayern Munich', votes: 89, totalAmount: 445.00, isCorrect: undefined },
      { id: '4', text: 'Other', votes: 43, totalAmount: 215.00, isCorrect: undefined }
    ],
    tags: ['football', 'champions-league', 'sports'],
    comments: 67,
    likes: 89,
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
      { id: '1', text: 'Yes, GPT-5 will be released in 2024', votes: 298, totalAmount: 1890.75, isCorrect: undefined },
      { id: '2', text: 'No, GPT-5 will not be released in 2024', votes: 167, totalAmount: 1349.50, isCorrect: undefined }
    ],
    tags: ['ai', 'openai', 'gpt'],
    comments: 123,
    likes: 256,
  },
  {
    id: '7',
    title: 'Next iPhone will have USB-C?',
    description: 'Will Apple finally switch to USB-C for the next iPhone release?',
    category: 'Technology',
    creator: '0x7777...8888',
    createdAt: new Date('2024-03-03'),
    endDate: new Date('2024-09-30'),
    status: 'active' as const,
    featured: false,
    juicedPool: false,
    totalPool: 1680.00,
    entryAmounts: [0.5, 1, 5],
    options: [
      { id: '1', text: 'Yes', votes: 189, totalAmount: 945.00, isCorrect: undefined },
      { id: '2', text: 'No', votes: 147, totalAmount: 735.00, isCorrect: undefined }
    ],
    tags: ['apple', 'iphone', 'usb-c'],
    comments: 34,
    likes: 78,
  },
];

export function RecentPonders() {
  return (
    <div className="space-y-4">
      {mockRecentPonders.map((ponder) => (
        <RecentPonderCard key={ponder.id} ponder={ponder} />
      ))}
    </div>
  );
}

function RecentPonderCard({ ponder }: { ponder: typeof mockRecentPonders[0] }) {
  const totalVotes = ponder.options.reduce((sum, option) => sum + option.votes, 0);
  const leadingOption = ponder.options.reduce((prev, current) => 
    prev.votes > current.votes ? prev : current
  );
  const leadingPercentage = totalVotes > 0 ? Math.round((leadingOption.votes / totalVotes) * 100) : 0;

  return (
    <Link href={`/ponders/${ponder.id}`}>
      <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 hover:bg-gray-900/50 hover:border-gray-700 transition-all duration-200 group">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          {/* Main Content */}
          <div className="flex-1 mb-4 lg:mb-0 lg:pr-6">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-xs font-medium text-blue-400 bg-blue-500/10 px-2 py-1 rounded-full">
                {ponder.category}
              </span>
              <span className="text-xs text-gray-500">•</span>
              <span className="text-xs text-gray-400">
                by {ponder.creator.slice(0, 6)}...{ponder.creator.slice(-4)}
              </span>
              <span className="text-xs text-gray-500">•</span>
              <span className="text-xs text-gray-400">
                {formatTimeAgo(ponder.createdAt)}
              </span>
            </div>

            <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
              {ponder.title}
            </h3>

            <p className="text-sm text-gray-400 mb-3 line-clamp-2">
              {ponder.description}
            </p>

            {/* Leading Option Progress */}
            <div className="mb-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-300 truncate">
                  Leading: {leadingOption.text}
                </span>
                <span className="text-sm font-medium text-blue-400 ml-2">
                  {leadingPercentage}%
                </span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-1.5">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-blue-400 h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${leadingPercentage}%` }}
                ></div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <div className="flex items-center space-x-1">
                <DollarSign className="w-4 h-4" />
                <span>{formatCurrency(ponder.totalPool)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{totalVotes}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MessageCircle className="w-4 h-4" />
                <span>{ponder.comments}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Heart className="w-4 h-4" />
                <span>{ponder.likes}</span>
              </div>
            </div>
          </div>

          {/* Right Side Info */}
          <div className="flex items-center justify-between lg:flex-col lg:items-end lg:justify-center lg:space-y-2 pt-4 lg:pt-0 border-t lg:border-t-0 border-gray-800">
            <div className="text-right">
              <div className="text-lg font-bold text-white">{formatCurrency(ponder.totalPool)}</div>
              <div className="text-xs text-gray-400">Total Pool</div>
            </div>
            
            <div className="text-right lg:text-right">
              <div className="flex items-center space-x-1 text-sm text-gray-400">
                <Clock className="w-4 h-4" />
                <span>Ends {formatTimeAgo(ponder.endDate)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tags */}
        {ponder.tags && ponder.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-800">
            {ponder.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs text-gray-400 bg-gray-800/50 px-2 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
