import { Layout } from '@/components/layout';
import { FeaturedPonders } from '@/components/featured-ponders';
import { RecentPonders } from '@/components/recent-ponders';
import { TrendingUp, Users, DollarSign, Trophy } from 'lucide-react';

const stats = [
  {
    name: 'Total Pool',
    value: '$124,532',
    icon: DollarSign,
    change: '+12.3%',
    changeType: 'positive' as const,
  },
  {
    name: 'Active Ponders',
    value: '847',
    icon: TrendingUp,
    change: '+4.2%',
    changeType: 'positive' as const,
  },
  {
    name: 'Total Users',
    value: '12,847',
    icon: Users,
    change: '+8.1%',
    changeType: 'positive' as const,
  },
  {
    name: 'Winners Today',
    value: '234',
    icon: Trophy,
    change: '+15.7%',
    changeType: 'positive' as const,
  },
];

export default function Home() {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Predict. Vote. Win.
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Join the ultimate prediction platform where your insights turn into rewards. 
            Vote on trending topics and compete with the best predictors worldwide.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.name}
                className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:bg-gray-900/70 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">{stat.name}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <div className="flex items-center mt-1">
                      <span className={`text-sm font-medium ${
                        stat.changeType === 'positive' ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {stat.change}
                      </span>
                      <span className="text-gray-400 text-sm ml-1">vs last week</span>
                    </div>
                  </div>
                  <div className="p-3 bg-blue-500/10 rounded-lg">
                    <Icon className="w-6 h-6 text-blue-400" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Featured Ponders */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Featured Ponders</h2>
            <span className="text-sm text-gray-400 bg-yellow-500/10 text-yellow-400 px-3 py-1 rounded-full">
              🔥 Juiced Pools
            </span>
          </div>
          <FeaturedPonders />
        </section>

        {/* Recent Ponders */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Recent Ponders</h2>
            <a 
              href="/ponders" 
              className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
            >
              View all →
            </a>
          </div>
          <RecentPonders />
        </section>
      </div>
    </Layout>
  );
}