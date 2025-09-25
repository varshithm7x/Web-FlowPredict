export interface User {
  id: string;
  address: string;
  username?: string;
  avatar?: string;
  balance: number;
  totalWinnings: number;
  totalVotes: number;
  accuracy: number;
  rank: number;
  createdAt: Date;
}

export interface Ponder {
  id: string;
  title: string;
  description: string;
  category: string;
  creator: string;
  createdAt: Date;
  endDate: Date;
  status: 'active' | 'ended' | 'resolved';
  featured: boolean;
  juicedPool: boolean;
  totalPool: number;
  entryAmounts: number[];
  options: PonderOption[];
  tags: string[];
  imageUrl?: string;
  resolution?: string;
  resolvedAt?: Date;
}

export interface PonderOption {
  id: string;
  text: string;
  votes: number;
  totalAmount: number;
  isCorrect?: boolean;
}

export interface Vote {
  id: string;
  userId: string;
  ponderId: string;
  optionId: string;
  amount: number;
  isFree: boolean;
  createdAt: Date;
  resolved: boolean;
  won?: boolean;
  winnings?: number;
}

export interface Comment {
  id: string;
  userId: string;
  ponderId: string;
  content: string;
  likes: number;
  createdAt: Date;
  parentId?: string;
  replies?: Comment[];
}

export interface Notification {
  id: string;
  userId: string;
  type: 'featured_ponder' | 'vote_result' | 'ponder_ended' | 'new_comment';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
  actionUrl?: string;
}

export interface LeaderboardEntry {
  user: User;
  position: number;
  totalWinnings: number;
  accuracy: number;
  totalVotes: number;
}

export type EntryAmount = 0.5 | 1 | 5;

export interface CreatePonderData {
  title: string;
  description: string;
  category: string;
  endDate: Date;
  options: string[];
  entryAmounts: EntryAmount[];
  tags: string[];
  imageUrl?: string;
}
