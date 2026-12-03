export interface LeaderboardUser {
  user_id: string;
  points: number;
  user_name: string;
  profiles: {
    username?: string;
    avatar_url?: string;
  };
}

export interface RankingItem {
  type: 'user' | 'separator' | 'regular';
  data: LeaderboardUser;
  rank: number;
  isCurrentUser: boolean;
}

export const RANK_MEDALS = ['🥇', '🥈', '🥉', '4', '5'] as const;
