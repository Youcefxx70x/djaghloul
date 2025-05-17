import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { createContext, useContext, useEffect } from "react";
import useGet from '~/db/useGet';
import { getCourseProgress, getCourses, getLesson, getLessonPercentage, getProfileStats, getTopTenUsers, getUnits, getUserProgress } from '~/db/queries';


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
    <MainContext.Provider value={{ data, isLoading, refetch, setRefresh }}>
      {children}
    </MainContext.Provider>
  );
};