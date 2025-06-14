import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Clears all AsyncStorage keys related to daily challenges and points.
 * Call this function to reset daily challenge progress for testing or debugging.
 */
export async function clearDailyChallengeStorage() {
  const keysToRemove = [
    'last_points_date',
    'daily_perfect_lessons',
    'daily10min_claim_date',
    'daily30min_claim_date',
    'daily_perfect_claim_date',
    'daily_points_claim_date',
    'daily_points',
    'quest_counter',
    'quest_last_date',
    'daily_counter',
    'last_points_date',
  ];
  try {
    await AsyncStorage.multiRemove(keysToRemove);
    console.log('Daily challenge AsyncStorage keys cleared.');
  } catch (e) {
    console.error('Error clearing AsyncStorage:', e);
  }
} 