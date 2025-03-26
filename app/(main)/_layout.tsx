import {  Redirect, Slot, Tabs, useRouter } from 'expo-router';
import { BookA } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View,Text } from 'react-native';
import { Session } from '@supabase/supabase-js'
import { supabase } from '~/lib/supabase';

const Layout = () => {
    const router=useRouter()

        const [session, setSession] = useState<Session | null>(null)
    
        useEffect(() => {
            supabase.auth.getSession().then(({ data: { session } }) => {
              setSession(session)
             
            })
            supabase.auth.onAuthStateChange((_event, session) => {
                setSession(session)
              })
            }, [])
    
    const TabsIcon=({children,color,name,focused})=>{
  

        return ( 
          <View className="items-center justify-center w-20 h-16 mt-10 gap-2">
            {children}
            <Text className={`${focused? 'font-lalezar color-[#FFA001]':'font-lalezar color-white'}  text-[12px]`} >
              {name}
            </Text>
      
          </View>
        )
      
      
      }
  

    return (
        
        <>
        <Tabs screenOptions={{
      tabBarShowLabel: false,
      tabBarActiveTintColor: '#FFA001',
      tabBarInactiveTintColor:'#CDCDE0',
        tabBarStyle:{
        backgroundColor:'#161622',
        borderTopWidth: 1,
        borderTopColor: '#232533',
        height: 86,
        

      }
    }} >

        <Tabs.Screen
            name="courses"
            options={{
            headerShown:false,
            title: 'courses',
            tabBarIcon: ({ color, size,focused }) => (
                <TabsIcon name={"courses"} color={color} focused={focused}><BookA  color={color} size={size} /></TabsIcon>
            ),
            }}
        />


        <Tabs.Screen
            name="leaderBoard"
            options={{
            headerShown:false,
            title: 'leaderBoard',
            tabBarIcon: ({ color, size }) => (
                <BookA  color={color} size={size} />
            ),
            }}
        />



        <Tabs.Screen
            name="quests"
            options={{
            headerShown:false,
            title: 'quests',
            tabBarIcon: ({ color, size }) => (
                <BookA  color={color} size={size} />
            ),
            }}
        />


        <Tabs.Screen
            name="learn"
            options={{
            headerShown:false,
            title: 'learn',
            tabBarIcon: ({ color, size,focused }) => (
                <BookA  color={color} size={size} />
            ),
            }}
        />


            <Tabs.Screen
            name="shop"
            options={{
            headerShown:false,
            title: 'learn',
            tabBarIcon: ({ color, size }) => (
                <BookA  color={color} size={size} />
            ),
            }}
        />





        </Tabs>
        </>
    );
}

const styles = StyleSheet.create({})

export default Layout;
