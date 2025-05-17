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
        
    <SafeAreaView style={{backgroundColor:'white',flex:1,}}>
        

         {step===0?<Step1 session={session} setStep={setStep}/>
         :step===1?<Account session={session} setStep={setStep}/>
            :<Step3 years={years}/>}
 

</SafeAreaView>
    );
}

const styles = StyleSheet.create({

})

export default SignUp;