import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const COUNTER_KEY = 'daily_counter';
const DATE_KEY = 'last_updated_date';

/**
 * Restores or resets the daily lesson timer counter and records elapsed lesson minutes on unmount.
 */
export function useDailyLessonTimer(
  setCounter: React.Dispatch<React.SetStateAction<number>>,
  updateQuestCounter: (minutes: number) => void
) {
  useEffect(() => {
    const loadCounter = async () => {
      const storedDate = await AsyncStorage.getItem(DATE_KEY);
      const today = new Date().toDateString();

      if (storedDate !== today) {
        // New day → reset counter
        await AsyncStorage.setItem(COUNTER_KEY, '0');
        await AsyncStorage.setItem(DATE_KEY, today);
        setCounter(0);
      } else {
        // Same day → restore counter
        const storedCounter = await AsyncStorage.getItem(COUNTER_KEY);
        if (storedCounter !== null) {
          setCounter(Number(storedCounter));
        }
      }
    };

    loadCounter();
  }, []);

  // Time tracking
  useEffect(() => {
    const startTime = Date.now();

    return () => {
      const endTime = Date.now();
      const elapsedMs = endTime - startTime;
      const elapsedMinutes = Math.floor(elapsedMs / 60000);

      // Update both counters
      setCounter((prev: number) => {
        const newCounter = prev + elapsedMinutes;
        AsyncStorage.setItem(COUNTER_KEY, newCounter.toString());
        return newCounter;
      });

      // Update quest counter
      if (elapsedMinutes > 0) {
        updateQuestCounter(elapsedMinutes);
      }
    };
  }, []);
}
