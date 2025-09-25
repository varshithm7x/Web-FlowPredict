'use client';

import { useState } from 'react';
import { Layout } from '@/components/layout';
import { 
  Bell, 
  TrendingUp, 
  Trophy, 
  MessageCircle,
  DollarSign,
  Check,
  X,
  Settings,
  Filter
} from 'lucide-react';
import { formatTimeAgo, formatCurrency } from '@/lib/utils';
import { useAppStore } from '@/store';
import toast from 'react-hot-toast';

// Mock notifications data
const mockNotifications = [
  {
    id: '1',
    type: 'vote_result' as const,
    title: 'You won a prediction!',
    message: 'Your vote on "Will Bitcoin reach $100,000 by end of 2024?" was correct. You earned $12.50!',
    read: false,
    createdAt: new Date('2024-03-12T10:30:00Z'),
    actionUrl: '/ponders/1',
    metadata: {
      winnings: 12.50,
      ponderTitle: 'Will Bitcoin reach $100,000 by end of 2024?'
    }
  },
  {
    id: '2',
    type: 'featured_ponder' as const,
    title: 'New Featured Ponder',
    message: 'A new juiced ponder "Next US President Election 2024" is now live with a $25,000 prize pool!',
    read: false,
    createdAt: new Date('2024-03-12T08:15:00Z'),
    actionUrl: '/ponders/2',
    metadata: {
      pool: 25000,
      ponderTitle: 'Next US President Election 2024'
    }
  },
  {
    id: '3',
    type: 'ponder_ended' as const,
    title: 'Ponder Ended',
    message: 'The ponder "Will Tesla stock reach $300 by Q2 2024?" has ended. Results are being finalized.',
    read: true,
    createdAt: new Date('2024-03-11T16:45:00Z'),
    actionUrl: '/ponders/4',
    metadata: {
      ponderTitle: 'Will Tesla stock reach $300 by Q2 2024?'
    }
  },
  {
    id: '4',
    type: 'new_comment' as const,
    title: 'New comment on your vote',
    message: 'Someone replied to your comment on "Will OpenAI release GPT-5 in 2024?"',
    read: true,
    createdAt: new Date('2024-03-11T14:20:00Z'),
    actionUrl: '/ponders/6#comments',
    metadata: {
      ponderTitle: 'Will OpenAI release GPT-5 in 2024?'
    }
  },
  {
    id: '5',
    type: 'vote_result' as const,
    title: 'Prediction result',
    message: 'Unfortunately, your vote on "Champions League Winner 2024" was incorrect. Better luck next time!',
    read: true,
    createdAt: new Date('2024-03-10T20:00:00Z'),
    actionUrl: '/ponders/5',
    metadata: {
      ponderTitle: 'Champions League Winner 2024'
    }
  },
];

const notificationTypes = [
  { value: 'all', label: 'All Notifications' },
  { value: 'vote_result', label: 'Vote Results' },
  { value: 'featured_ponder', label: 'Featured Ponders' },
  { value: 'ponder_ended', label: 'Ponder Ended' },
  { value: 'new_comment', label: 'Comments' },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState('all');
  const [showSettings, setShowSettings] = useState(false);
  const { markAllNotificationsAsRead } = useAppStore();

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'vote_result':
        return <Trophy className="w-5 h-5 text-yellow-400" />;
      case 'featured_ponder':
        return <TrendingUp className="w-5 h-5 text-blue-400" />;
      case 'ponder_ended':
        return <Bell className="w-5 h-5 text-purple-400" />;
      case 'new_comment':
        return <MessageCircle className="w-5 h-5 text-green-400" />;
      default:
        return <Bell className="w-5 h-5 text-gray-400" />;
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );
    markAllNotificationsAsRead();
    toast.success('All notifications marked as read');
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
    toast.success('Notification deleted');
  };

  const filteredNotifications = notifications.filter(notif => 
    filter === 'all' || notif.type === filter
  );

  const unreadCount = notifications.filter(notif => !notif.read).length;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Notifications</h1>
            <p className="text-gray-400">
              Stay updated with your prediction activities
              {unreadCount > 0 && (
                <span className="ml-2 px-2 py-1 bg-red-500/20 text-red-400 rounded-full text-sm">
                  {unreadCount} unread
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center space-x-3">
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
              >
                <Check className="w-4 h-4" />
                <span>Mark all read</span>
              </button>
            )}
            
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white rounded-lg transition-colors"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-400">Filter by type:</span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {notificationTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => setFilter(type.value)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  filter === type.value
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-700/50'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Notifications Settings */}
        {showSettings && (
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-semibold text-white mb-4">Notification Settings</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-white font-medium">Vote Results</span>
                  <p className="text-gray-400 text-sm">Get notified when your predictions are resolved</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded text-blue-500 focus:ring-blue-500" />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-white font-medium">Featured Ponders</span>
                  <p className="text-gray-400 text-sm">Get notified about new featured ponders with juiced pools</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded text-blue-500 focus:ring-blue-500" />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-white font-medium">Comments</span>
                  <p className="text-gray-400 text-sm">Get notified when someone replies to your comments</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded text-blue-500 focus:ring-blue-500" />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-white font-medium">Ponder Updates</span>
                  <p className="text-gray-400 text-sm">Get notified when ponders you voted on end</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded text-blue-500 focus:ring-blue-500" />
              </div>
            </div>
          </div>
        )}

        {/* Notifications List */}
        <div className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="w-12 h-12 mx-auto mb-4 text-gray-400 opacity-50" />
              <p className="text-gray-400 text-lg">No notifications found</p>
              <p className="text-gray-500 text-sm">
                {filter === 'all' ? 'You\'re all caught up!' : `No ${notificationTypes.find(t => t.value === filter)?.label.toLowerCase()} notifications`}
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`border rounded-xl p-6 transition-all duration-200 hover:bg-gray-900/30 ${
                  notification.read
                    ? 'bg-gray-900/20 border-gray-800'
                    : 'bg-blue-500/5 border-blue-500/20'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 mt-1">
                    {getNotificationIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className={`font-semibold ${notification.read ? 'text-gray-300' : 'text-white'}`}>
                        {notification.title}
                      </h3>
                      
                      <div className="flex items-center space-x-2 ml-4">
                        <span className="text-gray-400 text-sm whitespace-nowrap">
                          {formatTimeAgo(notification.createdAt)}
                        </span>
                        
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="p-1 text-gray-400 hover:text-blue-400 transition-colors"
                            title="Mark as read"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        )}
                        
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="p-1 text-gray-400 hover:text-red-400 transition-colors"
                          title="Delete notification"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    <p className={`mb-3 ${notification.read ? 'text-gray-400' : 'text-gray-300'}`}>
                      {notification.message}
                    </p>

                    {/* Metadata */}
                    {notification.metadata && (
                      <div className="flex items-center space-x-4 text-sm">
                        {notification.metadata.winnings && (
                          <div className="flex items-center space-x-1 text-green-400">
                            <DollarSign className="w-3 h-3" />
                            <span>+{formatCurrency(notification.metadata.winnings)}</span>
                          </div>
                        )}
                        
                        {notification.metadata.pool && (
                          <div className="flex items-center space-x-1 text-blue-400">
                            <Trophy className="w-3 h-3" />
                            <span>{formatCurrency(notification.metadata.pool)} pool</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Action Button */}
                    {notification.actionUrl && (
                      <div className="mt-4">
                        <a
                          href={notification.actionUrl}
                          className="inline-flex items-center space-x-1 text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
                        >
                          <span>View Details</span>
                          <span>→</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}
