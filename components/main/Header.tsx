import { View, Text, Image } from 'react-native'
import images from "../../constants/images"
import {  Loader2, Snail } from 'lucide-react-native';
import  { cssInterop }   from 'nativewind';
import DD from './DD';
export default function Header({profile_url,session}:{profile_url?: string,session?:any}) {
    const Load = cssInterop(Loader2, {
        className: { target: 'style' }, // maps `className` to the native `style` prop
      });
       const logoStyle=session?"justify-between":"justify-center"
  return (
    <View className={`flex flex-row h-30 pt-5 w-full border-b-2 border-slate-200 px-4  items-center ${logoStyle}`}>
        <View className="pt-5 pl-4 pb-7 flex-row  justify-start gap-x-3">
          <View>{/*<Image source={images.default_avatar} alt="mascot" resizeMode='contain'  className="h-[40px] w-[40px]" />*/}<Snail color="green" size={48}/></View>
          <View className="justify-center -ml-3"><Text className="text-3xl font-extrabold text-green-600 tracking-tighter font-nunito justify-center ">Djaghloul</Text></View>
          
        </View>
        {/*<Load color="lime" size={48} className="animate-spin mr-5"/>*/}
        {session&&<DD><Image source={images.default_avatar} alt="mascot" resizeMode='contain'  className="h-[40px] w-[40px] rounded-full border-2 border-slate-500" /></DD>}
        
    </View>
  );
}