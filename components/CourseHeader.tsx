
import {  View,Text } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Button } from './ui/button';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {useBackButton} from '@/store/useVars'

type Props = {
    title: string;
    setShowDrawer:(b:boolean)=>void
  };

const CourseHeader = ({ title ,setShowDrawer}: Props) => {
    const router = useRouter();
    
    const{isBack,change}=useBackButton()
    return (
        <View className=" h-16 px-4 mb-5 flex-row items-center justify-between bg-transparent border-b-2 border-neutral-200 opacity-90 " >
            <Button variant={'ghost'} size="sm" className="h-full items-center justify-center pt-5" onPress={()=>{change();router.replace("/")}}> <ArrowLeft size={20} strokeWidth={2} color="#9ca3af" /> </Button>
            <Text className="text-xl font-lalezar text-neutral-600 pt-2">{title}</Text>
            <Button variant="ghost" onPress={() => {setShowDrawer(true);}}><MaterialCommunityIcons name="book-open" size={25} color="#9ca3af" /></Button>

             {/* Spacer to balance layout */}
            
            
        </View>
    );
}



export default CourseHeader;
