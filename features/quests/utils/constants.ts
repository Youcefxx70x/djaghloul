import { ImageSourcePropType } from 'react-native';

export const CLAIM_KEY_10 = 'daily10min_claim_date';
export const CLAIM_KEY_30 = 'daily30min_claim_date';
export const CLAIM_KEY_PERFECT = 'daily_perfect_claim_date';
export const CLAIM_KEY_POINTS = 'daily_points_claim_date';
export const PERFECT_LESSONS_KEY = 'daily_perfect_lessons';
export const POINTS_TARGET = 200;

export interface DailyChallenge {
  id: string;
  title: string;
  icon: ImageSourcePropType;
  points: number;
}

export const DAILY_CHALLENGES: DailyChallenge[] = [
  { id: '2', title: 'اقضِ 10 دقائق في التعلم', icon: require('@/assets/images/treasure chest.png'), points: 20 },
  { id: '4', title: 'اقضِ 30 دقيقة في التعلم', icon: require('@/assets/images/treasure chest.png'), points: 50 },
  { id: '3', title: 'أكمل 3 دروس مثالية', icon: require('@/assets/images/treasure chest.png'), points: 30 },
];
