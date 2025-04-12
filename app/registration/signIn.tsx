import React from 'react';
import { Alert, StyleSheet, View,Text } from 'react-native';
import { useState, useEffect } from 'react'
import { supabase } from '~/lib/supabase'
import Auth from '~/components/Auth'
import Auth2 from '~/components/Auth2'
import Account from '~/components/logic/sign_up/Account'
import { Session } from '@supabase/supabase-js'
import {  Input } from '@rneui/themed'
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from '~/components/ui/button';
import LottieView from 'lottie-react-native';
import { Link, router, useRouter } from 'expo-router';
const SignIn = () => {
      const [email, setEmail] = useState('')
      const [password, setPassword] = useState('')
      const [loading, setLoading] = useState(false)
      const router=useRouter()

      

       async function signInWithEmail() {
          setLoading(true)
          const { error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
          })
      
          if (error) Alert.alert(error.message)
            
            
          setLoading(false)
          if(!error) router.replace('../')
        }
      
    return (
        <LinearGradient
            // You can tweak the colors and positions here
            colors={['#B4e177' ,'#e3f2fd', '#ffffff']}
            start={{ x: 0.0, y: 0.0 }}
            end={{ x: 0.0, y: 1.0 }}
            style={{ flex: 1 }}
          >
        <SafeAreaView className="flex-1 justify-center gap-y-8">
        <View className="flex-row items-center justify-center">
            <Text className="text-[40px] font-lalezar text-center text-muted-foreground z-10 ml-8">Sign In</Text>
            <LottieView
                source={require('../../assets/lotties/salesman-holding-tablet.json')}
                autoPlay
                loop
                style={styles.lottie}/>
            </View>
        <View className="flex-1 px-4 justify-center">
            
            <View >
                <Input
                label="Email"
                onChangeText={(text) => setEmail(text)}
                value={email}
                placeholder="email@address.com"
                autoCapitalize={'none'}
                className="border rounded-xl border-slate-500 text-center  focus:border-green-400 focus:border-2 font-lalezar"
                />
            </View>
            <View>
                <Input
                label="Password"
                onChangeText={(text) => setPassword(text)}
                value={password}
                secureTextEntry={true}
                placeholder="Password"
                autoCapitalize={'none'}
                className="border rounded-xl border-slate-500 text-center focus:border-green-400 focus:border-2 font-lalezar"
                />
            </View>
            <View className="mt-16">
                <Button variant="primary" size="lg" disabled={loading} onPress={() => signInWithEmail()}  > Sign in </Button>
                <Link href="./signUp" className="items-center text-lg text-center mt-4 font-lalezar text-orange-500">don't have an account?</Link>
            </View>
        </View>
        
    
    </SafeAreaView>
    </LinearGradient>
    );
}

const styles = StyleSheet.create({
    lottie:{
        width: 120,
        height: 200,
        alignSelf: 'center',
        marginLeft: -100,
        zIndex:0
    }
})

export default SignIn;
