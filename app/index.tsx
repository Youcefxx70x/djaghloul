import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Text, View ,Image, ScrollView, Alert} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "~/components/main/Header";
import { Button } from "~/components/ui/button";
import images from "~/constants/images";;
import { supabase } from '~/lib/supabase'
import { Session } from '@supabase/supabase-js'
import { useContext, useEffect, useState } from "react";
import Pop from "~/components/main/Pop";
import DD from "~/components/main/DD";
import { AuthContext } from "~/components/guard/SessionProvider";
import Confetti from "~/components/anim/Confetti";
import Loading from "~/components/anim/Loading";
import { getUserProgress } from "~/db/queries";
import useGet from "~/db/useGet";
import { useBackButton } from "~/store/useVars";





export default function Index() {
  const router=useRouter();
  const {data,isLoading}:{data:any,isLoading:boolean,refetch:()=>void}=useGet([getUserProgress])
  const {session,finalizedOnboarding,loading,setSession}=useContext(AuthContext)
  const [disabled,setDisabled]=useState(false)
   const{isBack,change}=useBackButton()
  
   useEffect(() => {
    const logoutIfBroken = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error || !data?.user) {
        await supabase.auth.signOut(); // clear token from storage
        setSession(null); // this will also reset your context
      }
    };
    logoutIfBroken();
  }, []);

  

  useEffect(()=>{
    console.log("ayy")
    console.log(isLoading)
    if(data && session && !isLoading){
      const [userProgress] = data;
      console.log("we here?")
      if(finalizedOnboarding&&!loading&&userProgress?.active_course_id){
        if(!isBack)
          router.push("./learn")
        else{
          change()
        }
      }

    }
    
  },[data])

  const MainBtns=()=>(
    <View className="gap-y-4">
      {session?finalizedOnboarding&&!loading?( <Button variant="primary" size="lg" className="w-[60%] h-16 mx-auto" onPress={()=>{router.push('./courses')}}><Text className="text-white text-2xl">Get Started</Text></Button>):(<Button variant="super" size="lg" className="w-[60%] h-16 mx-auto" onPress={()=>{router.push('./registration/signUp')}}><Text className="text-white text-2xl">Continue onboarding</Text></Button>)
      :(
      <>
      <Button variant="primary" size="lg" className="w-[60%] h-16 mx-auto" onPress={()=>{router.push('./registration/signUp')}} disabled={disabled}><Text className="text-white text-2xl">Get Started</Text></Button>
      <Button size="lg" variant="primaryOutline" className="w-[60%] h-16 mx-auto"onPress={()=>{router.push('./registration/signIn')}}>I already have an account</Button>
      </>)}
    </View>)


   


  return (
    <LinearGradient
        // You can tweak the colors and positions here
        colors={['#F8F9FF', '#E3F9FF', '#C8FACD']}
        start={{ x: 0.0, y: 0.0 }}
        end={{ x: 0.0, y: 1.0 }}
        style={{ flex: 1 }}
      >
        <Confetti/>
    <SafeAreaView className="flex-1 bg-gradient-to-b from-lime-100 from-0% via-green-50 via-50% to-green-300 to-100%">
      <ScrollView contentContainerStyle={{flexGrow: 1}}>
        <Header session={session}/>
        
     
   
          
        <View className="flex-1 flex justify-around">
          <View >
              <View className="h-[300px] overflow-hidden w-full px-10 py-8 "><Image source={images.frame} className=" w-full" resizeMode="contain"  /></View>
              <View><Text className="mb-1 pt-5 text-3xl  font-lalezar text-center color-slate-500">Learn ,Practice and master with </Text>
              <View className="flex-row-reverse justify-center"><Text className="font-lalezar text-slate-700 text-5xl pt-4  text-center">جغلول</Text></View></View>
              
              <Image source={images.path} resizeMode='contain' className="absolute w-[128px] h-[15px]  -bottom-2  right-[120px] "/>
              

              
          </View> 
          
          


         {loading?<Loading/>:<MainBtns/>}
         
          
          
        </View>
        
   
    </ScrollView>
    
    </SafeAreaView>
     </LinearGradient>
  );
}

/*secondary
secondaryOutline
danger
dangerOutline
super
superOutline
bg
ghost*/
