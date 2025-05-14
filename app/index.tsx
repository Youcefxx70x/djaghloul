import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Text, View, Image, ScrollView, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "~/components/main/Header";
import { Button } from "~/components/ui/button";
import images  from "@/constants/images";;
import { supabase } from '~/lib/supabase'
import { useContext, useEffect, useState } from "react";
import Pop from "~/components/main/Pop";
import DD from "~/components/main/DD";
import { AuthContext } from "~/components/guard/SessionProvider";
import Confetti from "~/components/anim/Confetti";
import Loading from "~/components/anim/Loading";
import { getUserProgress } from "~/db/queries";
import useGet from "~/db/useGet";
import { useBackButton } from "~/store/useVars";
import LoadingLottie from "~/components/anim/LoadingLottie";
import MainContainer from "~/components/main/MainContainer";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  runOnJS,
} from 'react-native-reanimated';




export default function Index() {
  const router = useRouter();
  const { data, isLoading }: { data: any, isLoading: boolean, refetch: () => void } = useGet([getUserProgress])
  const { session, finalizedOnboarding, loading, setSession } = useContext(AuthContext)
  const [disabled, setDisabled] = useState(false)
  const { isBack, change } = useBackButton()
  const [replace,setReplace]=useState(true)
    const opacity = useSharedValue(0);

      const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));






  useEffect(() => {
    console.log("ayy")
    console.log(isLoading)
    if (data && session && !isLoading) {
      const [userProgress] = data;
      console.log("we here?")
      if (finalizedOnboarding  && userProgress?.active_course_id) {
        if (!isBack)
          router.replace("/learn")
        else {
          change()
          setReplace(false)
        }
      }

    }

  }, [data,isLoading,loading])


  useEffect(() => {
    // Fade in over 500ms
    opacity.value = withTiming(1, { duration: 1000 }, () => {
      // Stay visible for 2s, then fade out
      opacity.value = withDelay(1000, withTiming(0, { duration: 700 }));
    });
  }, []);

  const MainBtns = () => (
    <View className="gap-y-4">
      {session ? finalizedOnboarding && !loading ? (<Button variant="primary" size="lg" className="w-[60%] h-16 mx-auto" onPress={() => { router.push('./courses') }}><Text className="text-white text-2xl">Get Started</Text></Button>) : (<Button variant="super" size="lg" className="w-[60%] h-16 mx-auto" onPress={() => { router.push('./registration/signUp') }}><Text className="text-white text-2xl">Continue onboarding</Text></Button>)
        : (
          <>
            <Button variant="primary" size="lg" className="w-[60%] h-16 mx-auto" onPress={() => { router.push('./registration/signUp') }} disabled={disabled}><Text className="text-white text-2xl">Get Started</Text></Button>
            <Button size="lg" variant="primaryOutline" className="w-[60%] h-16 mx-auto" onPress={() => { router.push('./registration/signIn') }}>I already have an account</Button>
          </>)}
    </View>)



  if(isLoading || loading || replace){
    return (
      <MainContainer>
            
          <View className="flex-1 items-center justify-center">
                <View className="">
                  
                  
                  
                  
                  
                  
                  
                  
                  
                   <Animated.View style={animatedStyle} className="items-center justify-center">
                  
                  <Text className="font-lalezar text-slate-700 text-[62px]   text-center">جغلول</Text>
                  <Image source={images.path} resizeMode='contain' className="absolute w-[160px] h-[20px]  -bottom-2   " />
                  </Animated.View>
                  </View>

                  
                
          </View>
           
      </MainContainer>
    )
  }

  return (


    <SafeAreaView className="flex-1 bg-gradient-to-b from-lime-100 from-0% via-green-50 via-50% to-green-300 to-100%">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>




        <View className="flex-1 flex justify-center ">
          <View className="mb-40">
            <View>
              <View className="flex-row-reverse justify-center">
                <Text className="font-lalezar text-slate-700 text-5xl pt-4  text-center">جغلول</Text>
              </View>
            </View>

            <Image source={images.path} resizeMode='contain' className="absolute w-[128px] h-[15px]  -bottom-2  right-[120px] " />



          </View>




          {loading ? <Loading /> : <MainBtns />}



        </View>


      </ScrollView>

    </SafeAreaView>
  );
}

