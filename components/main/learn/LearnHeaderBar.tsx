import { Image, TouchableOpacity, View, Text } from 'react-native';
import HeaderBar from '~/components/HeaderBar';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
const LearnHeaderBar = ({ userProgress, setShowDrawer }: any) => {
  const router = useRouter();

const speak =  (say:string) => {
      Speech.stop()
      Speech.speak(say,{ language:"ar",pitch: 1.4, rate: 0.9,});
    }

  return (
    <HeaderBar
      first={
        <View className="border-2 border-slate-400 bg-green-50 rounded-xl p-2">
          <TouchableOpacity onPress={() =>{speak("الحساب"); router.push("/profile/profile")}}>
            <Image
              source={require("@/assets/images/garcon.png")}
              className="w-[30px] h-[45px]"
            />
          </TouchableOpacity>
        </View>
      }
      middle={
        <View className="flex-row items-center justify-center gap-4">
          <View className="flex-row items-center">
            <Image
              source={require("@/assets/icons/flash.png")}
              className="h-[28px] w-[28px] -mr-0.5 "
            />
            <Text className="text-3xl font-lalezar text-orange-500 pt-4">
              {userProgress.points}
            </Text>
          </View>
          <View className="flex-row items-center">
            <Image
              source={require("@/assets/icons/heart.png")}
              className="h-[28px] w-[28px] -mr-0.5"
            />
            <Text className="text-3xl font-lalezar text-red-500 pt-4">
              {userProgress.hearts}
            </Text>
          </View>
        </View>
      }
      last={
        <TouchableOpacity onPress={() =>{speak("الدروس"); setShowDrawer(true)}}>
          <View className="bg-slate-600 rounded-lg px-1 py-2">
            <Feather name="book" size={38} color="white" />
          </View>
        </TouchableOpacity>
      }
    />
  );
};

export default LearnHeaderBar;