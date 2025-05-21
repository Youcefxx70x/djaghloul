import { Stack } from "expo-router";

import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import '~/global.css'
import { StatusBar } from "expo-status-bar";
import { PortalHost } from "@rn-primitives/portal";
import { useFonts, Lalezar_400Regular } from '@expo-google-fonts/lalezar';
import { Nunito_700Bold, Nunito_500Medium, Nunito_800ExtraBold } from '@expo-google-fonts/nunito';
import { Outfit_600SemiBold } from '@expo-google-fonts/outfit';

import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect } from 'react';

import { OverlayProvider } from '@gluestack-ui/overlay';
import SessionProvider from "~/components/guard/SessionProvider";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useSoundStore } from "~/store/sound";
const queryClient = new QueryClient();
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {

  const [fontsLoaded] = useFonts({
    Nunito: require('../assets/fonts/Nunito-VariableFont_wght.ttf'),
    Lalezar_400Regular,
    nunito_b: Nunito_700Bold,
    nunito_m: Nunito_500Medium,
    nunito_xb: Nunito_800ExtraBold,
    outfit_sb: Outfit_600SemiBold

  });
  //const { initializeSound, isLoaded } = useSoundStore();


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
      <QueryClientProvider client={queryClient}>
        <GluestackUIProvider>
          <OverlayProvider>
            <SessionProvider>
              <Stack>
                <Stack.Screen name="index" options={{ headerShown: false }} />
                <Stack.Screen name="test/page" options={{ headerShown: false }} />
                <Stack.Screen name="registration/signIn" options={{ headerShown: false }} />
                <Stack.Screen name="registration/signUp" options={{ headerShown: false }} />
                <Stack.Screen name="(main)" options={{ headerShown: false }} />
                <Stack.Screen name="(main)/(tabs)" options={{ headerShown: false }} />

                <Stack.Screen name="lesson" options={{ headerShown: false }} />
                <Stack.Screen name="profile/profile" options={{ headerShown: false }} />
                <Stack.Screen name="profile/editprofile" options={{ headerShown: false }} />
                <Stack.Screen name="courses/index" options={{ headerShown: false }} />

              </Stack>
            </SessionProvider>
            <PortalHost />
            <StatusBar translucent backgroundColor="transparent" style="light" />
          </OverlayProvider>
        </GluestackUIProvider>
      </QueryClientProvider>

    </>);
}

