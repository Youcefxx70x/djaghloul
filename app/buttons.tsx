import { useRouter } from "expo-router";
import { Loader, Loader2, Loader2Icon } from "lucide-react-native";
import { Text, View ,Image, ScrollView} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SvgXml  } from "react-native-svg";
import { Button } from "~/components/ui/button";
import images from "~/constants/images";;



export default function Buttons() {

  
  return (
    <SafeAreaView className="flex-1">
      <ScrollView>
    <View className=" flex-1 w-full mx-auto items-center gap-y-5 justify-center">
    <Text className="font-lalezar text-muted-foreground text-3xl text-center">BUTTONS</Text>
      <View className="w-full flex flex-row justify-around"> 
        <Button variant="secondary"  className="w-[40%]"><Text className="text-white font-lalezar ">secondary</Text></Button>
        <Button variant="secondary"  className="w-[40%]"><Text className="text-white">ثانوي</Text></Button>
      
      </View>

      <View className="w-full flex flex-row justify-around"> 
      <Button variant="primary"  className="w-[40%]"><Text className="text-white">primary</Text></Button>
      <Button variant="primary"  className="w-[40%]"><Text className="text-white">أساسي</Text></Button>
      
      </View>

      <View className="w-full flex flex-row justify-around"> 
      <Button variant="primaryOutline" size="lg" className="w-[40%]">primaryOutline</Button>
      <Button variant="primaryOutline" size="lg" className="w-[40%]"> زر تفصيلي أساسي</Button>
      
      </View>


      <View className="w-full flex flex-row justify-around"> 
      <Button variant="secondaryOutline" className="w-[40%]">secondaryOutline</Button>
      <Button variant="secondaryOutline" className="w-[40%]">زر تفصيلي ثانوي</Button>
      
      </View>


      <View className="w-full flex flex-row justify-around"> 
      <Button variant="danger" className="w-[40%]"><Text className="text-white">danger</Text></Button>
      <Button variant="danger" className="w-[40%]"><Text className="text-white">خطر</Text></Button>
      
      </View>


      <View className="w-full flex flex-row justify-around"> 
      <Button variant="super" className="w-[40%]"><Text className="text-white">super</Text></Button>
      <Button variant="super" className="w-[40%]"><Text className="text-white">ممتاز</Text></Button>
      
      </View>
     
      
      
      
      
      
      
 
    </View>
    <View className="animate-spin"><Loader color="black" size={48} className="animate-spin"/></View>
    <Loader2 className="h-5 w-5 font-bold"/>
    <View><Loader2Icon className="h-5"/></View>
    </ScrollView>
    </SafeAreaView>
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
