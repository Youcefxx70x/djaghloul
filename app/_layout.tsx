import { Stack,  } from "expo-router";

import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import '~/global.css'
import { StatusBar } from "expo-status-bar";
import { PortalHost } from "@rn-primitives/portal";
import { useFonts, Lalezar_400Regular } from '@expo-google-fonts/lalezar';
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect } from 'react';

import { OverlayProvider } from '@gluestack-ui/overlay';
// Prevent the splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {

  const [fontsLoaded] = useFonts({
    Nunito: require('../assets/fonts/Nunito-VariableFont_wght.ttf'),
    Lalezar_400Regular
  });
  

  useEffect(() => {
    async function hideSplash() {
      if (fontsLoaded) {
        // Hide the splash screen once fonts are loaded
        await SplashScreen.hideAsync();
      }
    }
    hideSplash();
    
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    // Render nothing until fonts are loaded
    return null;
  }

  



  return (
  <>
    <GluestackUIProvider>
    <OverlayProvider>
  <Stack>
      <Stack.Screen name="index" options={{headerShown:false}}/>
      <Stack.Screen name="test/page" options={{headerShown:false}}/>
      <Stack.Screen name="registration/signIn" options={{headerShown:false}}/>
      <Stack.Screen name="registration/signUp" options={{headerShown:false}}/>
      <Stack.Screen name="(main)/courses" options={{headerShown:false}}/>
      
  </Stack>
  <PortalHost/>
  <StatusBar translucent backgroundColor="transparent" style="light" />
  </OverlayProvider>
  </GluestackUIProvider>

  </>);
}
