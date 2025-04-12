import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MainContainer = ({children}:{children?:React.ReactNode}) => {
    return (
             <LinearGradient
             colors={['#F8F9FF', '#E3F9FF', '#C8FACD']}
             start={{ x: 0, y: 0 }}
             end={{ x: 0.5, y: 1 }}
             style={{ flex: 1 }}
           >
                 <SafeAreaView className="flex-1">
                             {children}
                 </SafeAreaView>
             </LinearGradient>
    );
}



export default MainContainer;
