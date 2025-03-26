import { Alert, StyleSheet, View,Text } from 'react-native';
import { useState, useEffect } from 'react'
import { supabase } from '~/lib/supabase'
import {  Input } from '@rneui/themed'
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '~/components/ui/button';
import LottieView from 'lottie-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const SignUp = () => {
        const [email, setEmail] = useState('')
        const [password, setPassword] = useState('')
        const [passwordConf, setPasswordConf] = useState('')
        const [loading, setLoading] = useState(false)
        const router=useRouter()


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
                    else{
                        router.replace('../')
                        }
        
                  


            }
           
            setLoading(false)
          }


    return (
        <LinearGradient
        // You can tweak the colors and positions here
        colors={['#B4e177' ,'#e3f2fd', '#ffffff']}
        start={{ x: 0.0, y: 0.0 }}
        end={{ x: 0.0, y: 1.0 }}
        style={{ flex: 1 }}
      >
    <SafeAreaView className="flex-1 justify-around ">
        <View className="flex-row items-center justify-center">
        <Text className="text-[40px] font-lalezar text-center text-muted-foreground z-10 ml-10">Sign Up</Text>
        <LottieView
            source={require('../../assets/lotties/book.json')}
            autoPlay
            loop
            style={styles.lottie}/>
        </View>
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
            label="Password"
            onChangeText={(text) => setPassword(text)}
            value={password}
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
            <Button variant="primary" size="lg" className="mt-10" disabled={loading} onPress={()=>{signUpWithEmail()}}  > Sign up </Button>
            
        </View>
    </View>

</SafeAreaView>
</LinearGradient>
    );
}

const styles = StyleSheet.create({
    lottie:{
        width: 100,
        height: 200,
        alignSelf: 'center',
        marginLeft: -50,
        zIndex:0
    }
})

export default SignUp;
