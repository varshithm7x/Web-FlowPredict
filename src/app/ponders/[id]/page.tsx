'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Layout } from '@/components/layout';
import { VotingInterface } from '@/components/voting-interface';
import { CommentSection } from '@/components/comment-section';
import { 
  ArrowLeft, 
  Clock, 
  Users, 
  DollarSign, 
  Share, 
  Heart,
  MessageCircle,
  TrendingUp,
  Calendar,
  User,
  ExternalLink
} from 'lucide-react';
import { formatCurrency, formatTimeAgo, formatDateTime, truncateAddress } from '@/lib/utils';
import toast from 'react-hot-toast';

// Mock data for individual ponder
const mockPonderData = {
  '1': {
    id: '1',
    title: 'Will Bitcoin reach $100,000 by end of 2024?',
    description: 'With increasing institutional adoption and potential ETF approvals, Bitcoin has been showing strong momentum. Several analysts predict it could reach the six-figure mark by the end of 2024. What factors do you think will influence this prediction?',
    category: 'Finance',
    creator: '0x1234567890123456789012345678901234567890',
    createdAt: new Date('2024-01-15'),
    endDate: new Date('2024-12-31'),
    status: 'active' as const,
    featured: true,
    juicedPool: true,
    totalPool: 15420.50,
    entryAmounts: [0.5, 1, 5],
    options: [
      { 
        id: '1', 
        text: 'Yes, Bitcoin will reach $100,000', 
        votes: 1247, 
        totalAmount: 8420.25,
        percentage: 58.3
      },
      { 
        id: '2', 
        text: 'No, Bitcoin will not reach $100,000', 
        votes: 892, 
        totalAmount: 7000.25,
        percentage: 41.7
      }
    ],
    tags: ['crypto', 'bitcoin', 'price-prediction'],
    imageUrl: '/images/bitcoin.jpg',
    likes: 342,
    comments: 89,
    shares: 156,
    resolution: null,
    resolvedAt: null,
    additionalInfo: {
      currentPrice: '$43,250',
      priceChange24h: '+2.4%',
      marketCap: '$847B',
      volume24h: '$28.5B'
    }
  },
  // Add more mock data for other ponders...
};

export default function PonderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [ponder, setPonder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [showVoting, setShowVoting] = useState(false);

  useEffect(() => {
    // Simulate API call to fetch ponder data
    const fetchPonder = async () => {
      setLoading(true);
      try {
        // In a real app, you'd fetch from your API
        const ponderData = mockPonderData[params.id as keyof typeof mockPonderData];
        if (ponderData) {
          setPonder(ponderData);
        } else {
          // Handle ponder not found
          router.push('/ponders');
        }
      } catch (error) {
        console.error('Error fetching ponder:', error);
        toast.error('Failed to load ponder');
      } finally {
        setLoading(false);
      }
    };

    fetchPonder();
  }, [params.id, router]);

  const handleLike = () => {
    setLiked(!liked);
    setPonder((prev: any) => ({
      ...prev,
      likes: liked ? prev.likes - 1 : prev.likes + 1
    }));
    toast.success(liked ? 'Removed from favorites' : 'Added to favorites');
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: ponder.title,
        text: ponder.description,
        url: window.location.href,
      });
    } catch (error) {
      // Fallback to clipboard
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard');
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-800 rounded w-3/4"></div>
            <div className="h-4 bg-gray-800 rounded w-1/2"></div>
            <div className="h-32 bg-gray-800 rounded"></div>
            <div className="h-64 bg-gray-800 rounded"></div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!ponder) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Ponder Not Found</h1>
          <p className="text-gray-400 mb-6">The ponder you're looking for doesn't exist.</p>
          <button
            onClick={() => router.push('/ponders')}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
          >
            Back to Ponders
          </button>
        </div>
      </Layout>
    );
  }

  const totalVotes = ponder.options.reduce((sum: number, option: any) => sum + option.votes, 0);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        {/* Header */}
        <div className="mb-8">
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
                  🔥 Juiced Pool
                </span>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleLike}
                className={`p-2 rounded-lg transition-colors ${
                  liked 
                    ? 'bg-red-500/20 text-red-400' 
                    : 'bg-gray-800 text-gray-400 hover:text-red-400'
                }`}
              >
                <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={handleShare}
                className="p-2 bg-gray-800 text-gray-400 hover:text-white rounded-lg transition-colors"
              >
                <Share className="w-5 h-5" />
              </button>
            </div>
          </div>

          <h1 className="text-3xl font-bold text-white mb-4">{ponder.title}</h1>
          
          <div className="flex items-center space-x-6 text-sm text-gray-400 mb-6">
            <div className="flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>by {truncateAddress(ponder.creator)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>Created {formatTimeAgo(ponder.createdAt)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>Ends {formatTimeAgo(ponder.endDate)}</span>
            </div>
          </div>

          <p className="text-gray-300 text-lg leading-relaxed">{ponder.description}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <DollarSign className="w-5 h-5 text-green-400" />
              <span className="text-gray-400 text-sm">Total Pool</span>
            </div>
            <p className="text-2xl font-bold text-white">{formatCurrency(ponder.totalPool)}</p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Users className="w-5 h-5 text-blue-400" />
              <span className="text-gray-400 text-sm">Total Votes</span>
            </div>
            <p className="text-2xl font-bold text-white">{totalVotes.toLocaleString()}</p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Heart className="w-5 h-5 text-red-400" />
              <span className="text-gray-400 text-sm">Likes</span>
            </div>
            <p className="text-2xl font-bold text-white">{ponder.likes}</p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <MessageCircle className="w-5 h-5 text-purple-400" />
              <span className="text-gray-400 text-sm">Comments</span>
            </div>
            <p className="text-2xl font-bold text-white">{ponder.comments}</p>
          </div>
        </div>

        {/* Additional Info (for finance ponders) */}
        {ponder.additionalInfo && (
          <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <TrendingUp className="w-5 h-5" />
              <span>Market Data</span>
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <p className="text-gray-400 text-sm">Current Price</p>
                <p className="text-white font-semibold">{ponder.additionalInfo.currentPrice}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">24h Change</p>
                <p className="text-green-400 font-semibold">{ponder.additionalInfo.priceChange24h}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Market Cap</p>
                <p className="text-white font-semibold">{ponder.additionalInfo.marketCap}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">24h Volume</p>
                <p className="text-white font-semibold">{ponder.additionalInfo.volume24h}</p>
              </div>
            </div>
          </div>
        )}

        {/* Voting Results */}
        <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Current Results</h3>
            <button
              onClick={() => setShowVoting(!showVoting)}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
            >
              {showVoting ? 'Hide Voting' : 'Vote Now'}
            </button>
          </div>

          <div className="space-y-4">
            {ponder.options.map((option: any, index: number) => (
              <div key={option.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium">{option.text}</span>
                  <div className="text-right">
                    <span className="text-blue-400 font-semibold">{option.percentage}%</span>
                    <p className="text-gray-400 text-sm">
                      {option.votes} votes • {formatCurrency(option.totalAmount)}
                    </p>
                  </div>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all duration-500 ${
                      index === 0 
                        ? 'bg-gradient-to-r from-blue-500 to-blue-400' 
                        : 'bg-gradient-to-r from-purple-500 to-purple-400'
                    }`}
                    style={{ width: `${option.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Voting Interface */}
        {showVoting && (
          <div className="mb-8">
            <VotingInterface 
              ponder={ponder} 
              onVote={(optionId, amount, isFree) => {
                console.log('Vote submitted:', { optionId, amount, isFree });
                toast.success('Vote submitted successfully!');
                setShowVoting(false);
              }} 
            />
          </div>
        )}

        {/* Tags */}
        {ponder.tags && ponder.tags.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {ponder.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="text-sm text-gray-400 bg-gray-800/50 px-3 py-1 rounded-full hover:bg-gray-700/50 transition-colors cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Comments Section */}
        <CommentSection ponderId={ponder.id} />
      </div>
    </Layout>
  );
}
