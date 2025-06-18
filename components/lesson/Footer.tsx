// components/Footer.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { CheckCircle, XCircle } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Button } from '../ui/button';

type FooterProps = {
  status: 'none' | 'correct' | 'wrong' | 'completed';
  disabled: boolean;
  onCheck: () => void;
  lessonId?: number;
  hearts:number;
  speak:(t:string)=>void
};

const Footer: React.FC<FooterProps> = ({ status, disabled, onCheck, lessonId ,hearts,speak}) => {
  const router = useRouter();

  // background color by status
  const bgClass =
    status === 'correct'
      ? 'bg-lime-200 border-transparent'
      : status === 'wrong'
      ? 'bg-red-100 border-transparent'
      : 'border-t-2 border-gray-200';

  // button label
  const label =
    status === 'none'
      ? 'تحقق'
      : status === 'correct'
      ? 'التالي'
      : status === 'wrong'
      ? 'الاعادة'
      : 'الاكمال';

      const variant=status==="correct"?"secondary":status==="wrong"?"danger":"primary"
  // handle main button tap
  const handlePress = () => {
    if (status === 'completed' && lessonId) {
      // jump back to lesson overview or practice again
      router.push(`./learn/${lessonId}`);
    } else {
      onCheck();
    }
  };

  return (
    <View className={`${bgClass}`} style={{zIndex:1001}}>
      <View className="w-full mx-auto items-center justify-between px-6 py-8 gap-5">
        {/* status messages */}
        {status === 'correct' && (
          <View className="flex-row items-center">
            <CheckCircle size={34} color="#22c55e" />
            <Text className="ml-2 text-green-500 font-bold text-2xl"> أحسنت عملا</Text>
          </View>
        )}
        {status === 'wrong' && (
          <View className="flex-row items-center">
            <XCircle size={32} color="#ef4444" />
            <Text className="ml-2 text-red-500 font-bold text-2xl">أعد المحاولة</Text>
          </View>
        )}
        {status === 'completed' && (
          <TouchableOpacity disabled={ disabled || hearts===0} onPress={handlePress} className="mr-auto">
            <Text className="text-blue-600 font-bold text-2xl">تمرن مرة أخرى </Text>
          </TouchableOpacity>
        )}

        {/* main action button */}
        <Button
            variant={variant}
          onPress={handlePress}
          disabled={ disabled || hearts===0}
          size="lg"
          className="w-full h-16 pt-4 items-center"
        
        >
          <Text className="text-white font-semibold text-2xl">{label}</Text>
        </Button>
      </View>
    </View>
  );
};

export default Footer;
