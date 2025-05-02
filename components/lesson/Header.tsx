import { View, Text, TouchableOpacity, Image } from 'react-native'
import { X, InfinityIcon } from 'lucide-react-native'
import { Progress, ProgressFilledTrack } from "@/components/ui/progresss"; // optional, you can use another lib or make custom
import { cn } from '@/lib/utils' // assuming you're using `cn()` utility for class merging
import { useEffect } from 'react';
import { useExitModal } from '~/store/useStore';



type Props = {
    hearts: number
    percentage: number
    hasActiveSubscription: boolean
  }
const Header = ({ hearts, percentage, hasActiveSubscription }: Props) => {
    const {open}=useExitModal()
    useEffect(()=>{
        console.log('useEffect called')
        console.log(percentage)
    },[percentage])


    return (
        <View className="pt-[20px] lg:pt-[50px] px-[20px] w-full flex-row items-center justify-around max-w-[1140px] mx-auto gap-4 bg-[#fff]">
                    <View className="flex-1 flex-row justify-center items-center mr-1 gap-2 px-4">
                    <TouchableOpacity onPress={()=>{
                        console.log("pressed")
                        open()
                    }}>
                        <X color="#64748b" size={32} className="opacity-75 " />
                    </TouchableOpacity>
                    <Progress value={percentage} size="lg" orientation="horizontal" className="h-[16px] ">
                        <ProgressFilledTrack className="bg-lime-500" />
                    </Progress>

                    </View>
                  
                    <View className="flex-row items-center">
                    <Image
                    source={require('~/assets/icons/heart.png')} // use .png instead of .svg for React Native
                    style={{ width: 28, height: 28, marginRight: -2}}
                    resizeMode="contain"
                    />
                     {hasActiveSubscription ? (
                        <InfinityIcon color="#f43f5e" size={24} strokeWidth={3} />
                        ) : (
                            <Text className="text-rose-500 font-nunito_xb m-0.5 text-3xl pt-3">{hearts}</Text>
                        )}
                    </View>
            
        </View>
    );
}



export default Header;
