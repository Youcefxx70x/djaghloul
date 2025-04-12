import { Alert, StyleSheet, View,Text } from 'react-native';
import { useState, useEffect, SetStateAction, useContext } from 'react'
import { supabase } from '~/lib/supabase'
import {  Input } from '@rneui/themed'
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '~/components/ui/button';
import LottieView from 'lottie-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { AuthContext } from '~/components/guard/SessionProvider';
import { Session } from '@supabase/supabase-js';

const Step1 = ({setStep,session}:{setStep:any,session?:Session}) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [passwordConf, setPasswordConf] = useState('')
    const [loading, setLoading] = useState(false)

    

    useEffect(() => {
        if(session){
            setStep(1)
        }
    },[])

    async function signUpWithEmail() {
        setLoading(true)
        if(!email || !password || !passwordConf){
            Alert.alert("please enter your infos")
        }else if(password!==passwordConf){
            Alert.alert("passwords dont match")

        }else{

            const {
                data: { session },
                error,
              } = await supabase.auth.signUp({
                email: email,
                password: password,
              })
          
              if (error) {Alert.alert(error.message)}
                else if (!session) Alert.alert('Please check your inbox for email verification!')
                    else{setStep(1)}
               
        }
       
        setLoading(false)
      }

    return (
        <View className="px-4 justify-center flex-1">

            <View >
                    <Input
                    label="Email"
                    onChangeText={(text) => setEmail(text)}
                    value={email}
                    placeholder="email@address.com"
                    autoCapitalize={'none'}
                    className="border rounded-xl border-slate-500 text-center focus:border-green-400 focus:border-2 font-lalezar"
                    />
            </View>
            <View>
                    <Input
                            onChangeText={(text) => setPassword(text)}
                            value={password}
                            label="Password"
                            secureTextEntry={true}
                            placeholder="Password"
                            autoCapitalize={'none'}
                            className="border rounded-xl border-slate-500 text-center focus:border-green-400 focus:border-2 font-lalezar "
                    />
                    <Input
                            label="Password Confirmation"
                            onChangeText={(text) => setPasswordConf(text)}
                            value={passwordConf}
                            secureTextEntry={true}
                            placeholder="Confirm Password"
                            autoCapitalize={'none'}
                            className="border rounded-xl border-slate-500 text-center focus:border-green-400 focus:border-2 font-lalezar"
                    />
            </View>

            <View>
                <Button variant="primary" size="lg" className="mt-10" disabled={loading} onPress={()=>{signUpWithEmail()}}  ><Text className="text-background-light"> Continue</Text></Button> 
            </View>
            
        </View>
    );
}

const styles = StyleSheet.create({})

export default Step1;
