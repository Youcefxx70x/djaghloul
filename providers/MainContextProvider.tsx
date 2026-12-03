import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { createContext, useContext, useEffect } from "react";
import useGet from '~/db/useGet';
import { getCourseProgress, getCourses, getLesson, getLessonPercentage, getProfileStats, getTopTenUsers, getUnits, getUserProgress } from '~/db/queries';
import AsyncStorage from '@react-native-async-storage/async-storage';

const QUEST_COUNTER_KEY = 'quest_counter';
const QUEST_DATE_KEY = 'quest_last_date';

export const MainContext = createContext<any>(null);

export const MainContextProvider = ({ children }: { children: React.ReactNode }) => {
  const { data, isLoading, refetch } = useGet([
    getUserProgress,
    getUnits,
    getCourseProgress,
    getCourses,
    getLessonPercentage,
    getLesson,
    getTopTenUsers,
    getProfileStats
  ]);
  const [refresh, setRefresh] = useState<any>(false);
  const [counter, setCounter] = useState(0);
  const [questCounter, setQuestCounter] = useState(0);
  const [dailyPoints, setDailyPoints] = useState(0);

  // Load counter and daily points
  useEffect(() => {
    const loadDailyData = async () => {
      const today = new Date().toDateString();
      const [savedCounter, savedDate, savedDailyPoints, savedQuestCounter, savedQuestDate] = await Promise.all([
        AsyncStorage.getItem('daily_counter'),
        AsyncStorage.getItem('last_points_date'),
        AsyncStorage.getItem('daily_points'),
        AsyncStorage.getItem(QUEST_COUNTER_KEY),
        AsyncStorage.getItem(QUEST_DATE_KEY)
      ]);

      if (savedDate !== today) {
        // New day, reset everything
        await AsyncStorage.multiSet([
          ['daily_counter', '0'],
          ['last_points_date', today],
          ['daily_points', '0'],
          [QUEST_COUNTER_KEY, '0'],
          [QUEST_DATE_KEY, today]
        ]);
        setCounter(0);
        setDailyPoints(0);
        setQuestCounter(0);
      } else {
        // Same day, restore values
        if (savedCounter !== null) {
          setCounter(parseInt(savedCounter));
        }
        if (savedDailyPoints !== null) {
          setDailyPoints(parseInt(savedDailyPoints));
        }
        if (savedQuestCounter !== null) {
          setQuestCounter(parseInt(savedQuestCounter));
        }
      }
    };

    loadDailyData();
  }, []);

  // Persist counter changes
  useEffect(() => {
    AsyncStorage.setItem('daily_counter', counter.toString()).catch(console.error);
  }, [counter]);

  // Persist quest counter changes
  useEffect(() => {
    AsyncStorage.setItem(QUEST_COUNTER_KEY, questCounter.toString()).catch(console.error);
  }, [questCounter]);

  // Persist daily points changes
  useEffect(() => {
    const updatePoints = async () => {
      try {
        await AsyncStorage.setItem('daily_points', dailyPoints.toString());
      } catch (error) {
        console.error('Error saving daily points:', error);
      }
    };
    updatePoints();
  }, [dailyPoints]);

  useEffect(() => {
    if (refresh) {
      refetch(false).catch((error) => {
        console.error("Refetch failed:", error);
      });
      setRefresh(false);
    }
  }, [refresh]);

  const updateDailyPoints = async (pointsToAdd: number) => {
    try {
      const newTotal = dailyPoints + pointsToAdd;
      await AsyncStorage.setItem('daily_points', newTotal.toString());
      setDailyPoints(newTotal);
    } catch (error) {
      console.error('Error updating daily points:', error);
    }
  };

  const updateQuestCounter = async (minutesToAdd: number) => {
    try {
      const newTotal = questCounter + minutesToAdd;
      await AsyncStorage.setItem(QUEST_COUNTER_KEY, newTotal.toString());
      setQuestCounter(newTotal);
    } catch (error) {
      console.error('Error updating quest counter:', error);
    }
  };

  return (
    <MainContext.Provider value={{ 
      data, 
      isLoading, 
      refetch, 
      setRefresh,
      counter,
      setCounter,
      questCounter,
      setQuestCounter,
      updateQuestCounter,
      dailyPoints,
      setDailyPoints,
      updateDailyPoints
    }}>
      {children}
    </MainContext.Provider>
  );
};