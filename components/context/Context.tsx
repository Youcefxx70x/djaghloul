import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { createContext, useContext, useEffect } from "react";
import useGet from '~/db/useGet';
import { getCourseProgress, getCourses, getLesson, getLessonPercentage, getProfileStats, getTopTenUsers, getUnits, getUserProgress } from '~/db/queries';
import AsyncStorage from '@react-native-async-storage/async-storage';


export const MainContext = createContext<any>(null);

export const MainContextProvider = ({ children }: { children: React.ReactNode }) => {
  const { data, isLoading, refetch }:{ data: any, isLoading: boolean, refetch: (b:boolean) => Promise<any> } = useGet([
    getUserProgress,
    getUnits,
    getCourseProgress,
    getCourses,
    getLessonPercentage,
    getLesson,
    getTopTenUsers,
    getProfileStats
  ]);
  const [refresh, setRefresh ] = useState<any>(false);
  const [counter ,setCounter] = useState(0);
  useEffect(() => {
    const loadCounter = async () => {
      const savedCounter = await AsyncStorage.getItem('daily_counter');
      const savedDate = await AsyncStorage.getItem('daily_counter_date');
      const today = new Date().toDateString();

      if (savedDate !== today) {
        // New day, reset counter
        setCounter(0);
        await AsyncStorage.setItem('daily_counter', '0');
        await AsyncStorage.setItem('daily_counter_date', today);
      } else if (savedCounter !== null) {
        setCounter(parseInt(savedCounter));
      }
    };

    loadCounter();
  }, []);

  // Persist counter change
  useEffect(() => {
    AsyncStorage.setItem('daily_counter', counter.toString()).catch(console.error);
  }, [counter]);

  useEffect(() => {
    console.log('context provider running')
    if (refresh) {
      console.warn("____________________________________________________________________refetch");
      refetch(false).catch((error) => {
        console.error("Refetch failed:", error);
      });
      setRefresh(false); // Assuming setToRefresh toggles to false
    }
  }, [refresh]); // Include dependencies

  return (
    <MainContext.Provider value={{ data, isLoading, refetch, setRefresh,counter,setCounter }}>
      {children}
    </MainContext.Provider>
  );
};