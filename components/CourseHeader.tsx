
import { StyleSheet, View,Text } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Button } from './ui/button';


type Props = {
    title: string;
  };

const CourseHeader = ({ title }: Props) => {
    const router = useRouter();
    return (
        <View className=" h-16 px-4 mb-5 flex-row items-center justify-between bg-transparent border-b-2 border-neutral-200 opacity-90">
            <Button variant={'ghost'} size="sm" className="h-full items-center justify-center pt-5" onPress={()=>{router.back()}}> <ArrowLeft size={20} strokeWidth={2} color="#9ca3af" /> </Button>
            <Text className="text-xl font-lalezar text-neutral-600 pt-2">{title}</Text>

             {/* Spacer to balance layout */}
            <View className="w-8" />
            
        </View>
    );
}



export default CourseHeader;
