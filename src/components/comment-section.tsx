'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { MessageCircle, Heart, Reply, Send, MoreHorizontal } from 'lucide-react';
import { formatTimeAgo, truncateAddress } from '@/lib/utils';
import toast from 'react-hot-toast';

interface Comment {
  id: string;
  userId: string;
  address: string;
  username?: string;
  content: string;
  likes: number;
  createdAt: Date;
  parentId?: string;
  replies?: Comment[];
  liked?: boolean;
}

// Mock comments data
const mockComments: Comment[] = [
  {
    id: '1',
    userId: '1',
    address: '0x1234567890123456789012345678901234567890',
    username: 'CryptoProphet',
    content: 'Given the current market conditions and institutional adoption, I think Bitcoin has a strong chance of reaching $100k. The ETF approvals are a game changer.',
    likes: 24,
    createdAt: new Date('2024-03-10T10:30:00Z'),
    liked: false,
    replies: [
      {
        id: '2',
        userId: '2',
        address: '0x2345678901234567890123456789012345678901',
        username: 'MarketSkeptic',
        content: 'I disagree. The market is too volatile and regulatory concerns could easily derail this prediction.',
        likes: 12,
        createdAt: new Date('2024-03-10T11:15:00Z'),
        parentId: '1',
        liked: false,
      }
    ]
  },
  {
    id: '3',
    userId: '3',
    address: '0x3456789012345678901234567890123456789012',
    username: 'TechAnalyst',
    content: 'Looking at the technical indicators and on-chain metrics, we\'re seeing strong accumulation patterns. This could be the setup for a major bull run.',
    likes: 18,
    createdAt: new Date('2024-03-10T14:20:00Z'),
    liked: false,
  },
  {
    id: '4',
    userId: '4',
    address: '0x4567890123456789012345678901234567890123',
    content: 'The macroeconomic environment is still uncertain. Interest rates and inflation could impact Bitcoin\'s trajectory significantly.',
    likes: 9,
    createdAt: new Date('2024-03-11T09:45:00Z'),
    liked: false,
  }
];

interface CommentSectionProps {
  ponderId: string;
}

export function CommentSection({ ponderId }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>(mockComments);
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { address, isConnected } = useAccount();

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isConnected) {
      toast.error('Please connect your wallet to comment');
      return;
    }

    if (!newComment.trim()) {
      toast.error('Please enter a comment');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const comment: Comment = {
        id: Date.now().toString(),
        userId: address!,
        address: address!,
        content: newComment.trim(),
        likes: 0,
        createdAt: new Date(),
        liked: false,
      };

      setComments(prev => [comment, ...prev]);
      setNewComment('');
      toast.success('Comment posted successfully!');
    } catch (error) {
      toast.error('Failed to post comment');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitReply = async (parentId: string) => {
    if (!isConnected) {
      toast.error('Please connect your wallet to reply');
      return;
    }

    if (!replyContent.trim()) {
      toast.error('Please enter a reply');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const reply: Comment = {
        id: Date.now().toString(),
        userId: address!,
        address: address!,
        content: replyContent.trim(),
        likes: 0,
        createdAt: new Date(),
        parentId,
        liked: false,
      };

      setComments(prev => prev.map(comment => {
        if (comment.id === parentId) {
          return {
            ...comment,
            replies: [...(comment.replies || []), reply]
          };
        }
        return comment;
      }));

      setReplyContent('');
      setReplyingTo(null);
      toast.success('Reply posted successfully!');
    } catch (error) {
      toast.error('Failed to post reply');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLikeComment = (commentId: string, isReply: boolean = false, parentId?: string) => {
    if (!isConnected) {
      toast.error('Please connect your wallet to like comments');
      return;
    }

    if (isReply && parentId) {
      setComments(prev => prev.map(comment => {
        if (comment.id === parentId) {
          return {
            ...comment,
            replies: comment.replies?.map(reply => {
              if (reply.id === commentId) {
                return {
                  ...reply,
                  liked: !reply.liked,
                  likes: reply.liked ? reply.likes - 1 : reply.likes + 1
                };
              }
              return reply;
            })
          };
        }
        return comment;
      }));
    } else {
      setComments(prev => prev.map(comment => {
        if (comment.id === commentId) {
          return {
            ...comment,
            liked: !comment.liked,
            likes: comment.liked ? comment.likes - 1 : comment.likes + 1
          };
        }
        return comment;
      }));
    }
  };

  return (
    <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6">
      <div className="flex items-center space-x-2 mb-6">
        <MessageCircle className="w-5 h-5 text-purple-400" />
        <h3 className="text-lg font-semibold text-white">
          Discussion ({comments.length + comments.reduce((sum, c) => sum + (c.replies?.length || 0), 0)})
        </h3>
      </div>

      {/* New Comment Form */}
      <form onSubmit={handleSubmitComment} className="mb-8">
        <div className="mb-4">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder={isConnected ? "Share your thoughts..." : "Connect your wallet to join the discussion"}
            disabled={!isConnected}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none h-24"
            maxLength={500}
          />
          <div className="text-right text-xs text-gray-500 mt-1">
            {newComment.length}/500
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-400">
            {isConnected ? (
              <span>Commenting as {truncateAddress(address!)}</span>
            ) : (
              <span>Connect your wallet to comment</span>
            )}
          </div>
          <button
            type="submit"
            disabled={!isConnected || !newComment.trim() || isSubmitting}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-400 text-white rounded-lg transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? 'Posting...' : 'Post Comment'}</span>
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No comments yet. Be the first to share your thoughts!</p>
          </div>
        ) : (
          comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              onLike={(commentId, isReply, parentId) => handleLikeComment(commentId, isReply, parentId)}
              onReply={(commentId) => setReplyingTo(commentId)}
              replyingTo={replyingTo}
              replyContent={replyContent}
              setReplyContent={setReplyContent}
              onSubmitReply={handleSubmitReply}
              isSubmitting={isSubmitting}
              isConnected={isConnected}
            />
          ))
        )}
      </div>
    </div>
  );
}

interface CommentItemProps {
  comment: Comment;
  onLike: (commentId: string, isReply?: boolean, parentId?: string) => void;
  onReply: (commentId: string) => void;
  replyingTo: string | null;
  replyContent: string;
  setReplyContent: (content: string) => void;
  onSubmitReply: (parentId: string) => void;
  isSubmitting: boolean;
  isConnected: boolean;
}

function CommentItem({
  comment,
  onLike,
  onReply,
  replyingTo,
  replyContent,
  setReplyContent,
  onSubmitReply,
  isSubmitting,
  isConnected
}: CommentItemProps) {
  return (
    <div className="space-y-4">
      {/* Main Comment */}
      <div className="flex space-x-4">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-medium text-sm">
          {comment.username ? comment.username[0].toUpperCase() : comment.address.slice(2, 4).toUpperCase()}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-2">
            <span className="font-medium text-white">
              {comment.username || truncateAddress(comment.address)}
            </span>
            <span className="text-gray-400 text-sm">
              {formatTimeAgo(comment.createdAt)}
            </span>
          </div>
          
          <p className="text-gray-300 mb-3 leading-relaxed">{comment.content}</p>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onLike(comment.id)}
              disabled={!isConnected}
              className={`flex items-center space-x-1 text-sm transition-colors ${
                comment.liked 
                  ? 'text-red-400' 
                  : 'text-gray-400 hover:text-red-400'
              } disabled:opacity-50`}
            >
              <Heart className={`w-4 h-4 ${comment.liked ? 'fill-current' : ''}`} />
              <span>{comment.likes}</span>
            </button>
            
            <button
              onClick={() => onReply(comment.id)}
              disabled={!isConnected}
              className="flex items-center space-x-1 text-sm text-gray-400 hover:text-blue-400 transition-colors disabled:opacity-50"
            >
              <Reply className="w-4 h-4" />
              <span>Reply</span>
            </button>
            
            <button className="text-gray-400 hover:text-white transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Reply Form */}
      {replyingTo === comment.id && (
        <div className="ml-14 space-y-3">
          <textarea
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            placeholder="Write a reply..."
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none h-20"
            maxLength={300}
          />
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-500">
              {replyContent.length}/300
            </div>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => {
                  setReplyContent('');
                  onReply('');
                }}
                className="px-3 py-1 text-sm text-gray-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => onSubmitReply(comment.id)}
                disabled={!replyContent.trim() || isSubmitting}
                className="px-4 py-1 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-400 text-white rounded text-sm transition-colors"
              >
                {isSubmitting ? 'Posting...' : 'Reply'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="ml-14 space-y-4 border-l border-gray-800 pl-4">
          {comment.replies.map((reply) => (
            <div key={reply.id} className="flex space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-medium text-xs">
                {reply.username ? reply.username[0].toUpperCase() : reply.address.slice(2, 4).toUpperCase()}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-medium text-white text-sm">
                    {reply.username || truncateAddress(reply.address)}
                  </span>
                  <span className="text-gray-400 text-xs">
                    {formatTimeAgo(reply.createdAt)}
                  </span>
                </div>
                
                <p className="text-gray-300 text-sm mb-2 leading-relaxed">{reply.content}</p>
                
                <button
                  onClick={() => onLike(reply.id, true, comment.id)}
                  disabled={!isConnected}
                  className={`flex items-center space-x-1 text-xs transition-colors ${
                    reply.liked 
                      ? 'text-red-400' 
                      : 'text-gray-400 hover:text-red-400'
                  } disabled:opacity-50`}
                >
                  <Heart className={`w-3 h-3 ${reply.liked ? 'fill-current' : ''}`} />
                  <span>{reply.likes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
