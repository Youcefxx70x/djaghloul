import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";


import { Text, View ,Image, ScrollView} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SvgXml  } from "react-native-svg";
import Snail from "~/components/anim/Snail";
import Header from "~/components/main/Header";
import MusicPlayer from "~/components/main/MusicPlayer";
import { Button } from "~/components/ui/button";
import images from "~/constants/images";;



export default function Index() {
  const router=useRouter();
  
  return (
    <LinearGradient
        // You can tweak the colors and positions here
        colors={['#ffffff' ,'#e3f2fd', '#B4e177']}
        start={{ x: 0.0, y: 0.0 }}
        end={{ x: 0.0, y: 1.0 }}
        style={{ flex: 1 }}
      >
    <SafeAreaView className="flex-1 bg-gradient-to-b from-lime-100 from-0% via-green-50 via-50% to-green-300 to-100%">
      <ScrollView contentContainerStyle={{flexGrow: 1}}>
        <Header/>
          
        <View className="flex-1 flex justify-around">
          <View >
              <View className="h-[300px] overflow-hidden w-full px-10 py-8 "><Image source={images.frame} className=" w-full" resizeMode="contain"  /></View>
              <View><Text className="mb-1 pt-5 text-3xl  font-lalezar text-center color-slate-500">Learn ,Practice and master with </Text>
              <View className="flex-row-reverse justify-center"><Text className="font-lalezar text-slate-700 text-5xl pt-4  text-center">جغلول</Text><MusicPlayer/></View></View>
              <Image source={images.path} resizeMode='contain' className="absolute w-[150px] h-[20px]  -bottom-2  right-[120px] opacity-50" />
              
          </View> 
          
          <Snail/>
        <View className="gap-y-4">
          <Button variant="secondary" size="lg" className="w-[60%] h-16 mx-auto" onPress={()=>{router.push('./buttons')}}><Text className="text-white text-2xl">Get Started</Text></Button>
          <Button size="lg" variant="primaryOutline" className="w-[60%] h-16 mx-auto">I already have an account</Button>
          </View>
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
