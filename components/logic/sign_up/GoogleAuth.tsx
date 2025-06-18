import React, { useState } from 'react';
import {  View, Alert, StyleSheet, Text, ActivityIndicator, TouchableOpacity, Image } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { supabase } from '~/lib/supabase';
import * as AuthSession from 'expo-auth-session';
import * as QueryParams from "expo-auth-session/build/QueryParams";
import { useRouter } from 'expo-router';
import { Button } from '~/components/ui/button';
import { hp, wp } from '~/helpers/common';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';


WebBrowser.maybeCompleteAuthSession();

export default function GoogleAuth({ setStep }: { setStep?: (step: number) => void }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const createSessionFromUrl = async (url: string) => {
    const { params, errorCode } = QueryParams.getQueryParams(url);
  
    if (errorCode) throw new Error(errorCode);
    const { access_token, refresh_token } = params;
  
    if (!access_token) return;
  
    const { data, error } = await supabase.auth.setSession({
      access_token,
      refresh_token,
    });
    if (error) throw error;
    return data.session;
  };
  

  const signInWithGoogle = async () => {
    try {
      setIsLoading(true);
      //@ts-ignore
      const redirectUrl = AuthSession.makeRedirectUri({ useProxy: true });
      console.log('🔍 Using redirect URL:', redirectUrl);

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      });

      if (error) {
        console.error('❌ Supabase OAuth error:', error);
        Alert.alert('Login Error', error.message);
        return;
      }

      if(data){
        console.warn(data)
      }

      if (data.url) {
        console.log('🔍 Opening OAuth URL in browser...');
        const result = await WebBrowser.openAuthSessionAsync(data.url, redirectUrl);

        if (result.type === 'success') {
       
          Alert.alert('Success', 'Logged in with Google!');
          const session = await createSessionFromUrl(result.url);
         console.warn("user and sesssion",session)

          router.replace('/'); // ✅ Move to next step
        } else if (result.type === 'cancel') {
          Alert.alert('Cancelled', 'Google login was cancelled');
        } else {
          Alert.alert('Error', 'Login failed');
        }
      }
    } catch (err) {
      console.error('❌ Sign in error:', err);
      Alert.alert('Error', 'Something went wrong during sign in');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View >
      <View>
        {isLoading ? (
          <ActivityIndicator size="small" color="#000" />
        ) : (
            <TouchableOpacity style={styles.googleButton} onPress={signInWithGoogle}>
              <Image
                source={require('~/assets/images/google.png')}
                style={{ width: 24, height: 24 }}
                resizeMode="contain"
              />
              <Text style={styles.googleText}>تسجيل الدخول عبر Google   </Text>
            </TouchableOpacity>
        )}
      </View>

     
    </View>
  );
}

const styles = StyleSheet.create({
  googleButton: {
    height: hp(7),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    width: '100%',
    alignSelf: 'stretch', // Ensures the button stretches to full width of its container
    justifyContent: 'center', // Center content horizontally
  },
  googleText: {
    marginLeft: 8,
    fontSize: 20,
    fontFamily: 'Lalezar_400Regular',
    color: '#555',
  },
});
