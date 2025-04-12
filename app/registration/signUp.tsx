import { Alert, StyleSheet, View,Text } from 'react-native';
import { useState, useEffect, useContext } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import LottieView from 'lottie-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import Step1 from '~/components/logic/sign_up/Step1';
import Account from '~/components/logic/sign_up/Account';
import { AuthContext } from '~/components/guard/SessionProvider';
import Step3 from '~/components/logic/sign_up/Step3';
import { getYears } from '~/db/queries';
import useGet from '~/db/useGet';
//3steps
//1 is done
//2 in progress user profile and images picker 
const SignUp = () => {
        const [step,setStep]=useState(0)
        const router=useRouter()
        const {session}=useContext(AuthContext)
        const {data:years}=useGet(getYears)
        
            useEffect(() => {
                if(session){
                    setStep(1)
                }
              
            },[])
        

         


    return (
        <LinearGradient
        // You can tweak the colors and positions here
        colors={['#B4e177' ,'#e3f2fd', '#ffffff']}
        start={{ x: 0.0, y: 0.0 }}
        end={{ x: 0.0, y: 1.0 }}
        style={{ flex: 1 }}
      >
    <SafeAreaView className="flex-1 ">
        <View className="flex-row items-center justify-center">
        <Text className="text-[40px] font-lalezar text-center text-muted-foreground z-10 ml-10">Sign Up</Text>
        <LottieView
            source={require('../../assets/lotties/book.json')}
            autoPlay
            loop
            style={styles.lottie}/>
        </View>

         {step===0?<Step1 session={session} setStep={setStep}/>
         :step===1?<Account session={session} setStep={setStep}/>
            :<Step3 years={years}/>}
 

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
