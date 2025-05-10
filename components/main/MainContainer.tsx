import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { wp, hp } from "../../helpers/common"; 

const MainContainer = ({children}:{children?:React.ReactNode}) => {
    return (
             <LinearGradient
             colors={['white', 'white', 'white']}
             start={{ x: 0, y: 0 }}
             end={{ x: 0.5, y: 1 }}
             style={{ flex: 1 }}
           >
                 <SafeAreaView className="flex-1" style={styles.container}>
                             {children}
                 </SafeAreaView>
             </LinearGradient>
    );
}
const styles = StyleSheet.create({
    container: {
      paddingTop: hp(2),
      paddingHorizontal: wp(5),
      paddingBottom: hp(5),
    },});

export default MainContainer;
