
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

            <Text className="text-3xl font-lalezar text-neutral-600 pt-8  text-center  flex-1" >{title}</Text>

             {/* Spacer to balance layout */}
            
        </View>
    );
}



export default CourseHeader;
