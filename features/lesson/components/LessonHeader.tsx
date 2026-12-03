import { View, Text, TouchableOpacity, Image } from 'react-native';
import { X, InfinityIcon } from 'lucide-react-native';
import { Progress, ProgressFilledTrack } from '@/components/ui/progress';
import { useExitModal } from '~/store/store';

type Props = {
  hearts: number;
  percentage: number;
  hasActiveSubscription: boolean;
  refetch: any;
};

const LessonHeader = ({ hearts, percentage, hasActiveSubscription }: Props) => {
  const { open } = useExitModal();

  return (
    <View className="px-[20px] w-full flex-row items-center justify-around mx-auto gap-4 bg-[#fff]">
      <View className="flex-1 flex-row justify-center items-center mr-1 gap-2 px-4">
        <TouchableOpacity onPress={() => open()}>
          <X color="#64748b" size={32} className="opacity-75" />
        </TouchableOpacity>
        <Progress value={percentage} size="lg" orientation="horizontal" className="h-[16px]">
          <ProgressFilledTrack className="bg-lime-500" />
        </Progress>
      </View>

      <View className="flex-row items-center">
        <Image
          source={require('~/assets/icons/heart.png')}
          style={{ width: 28, height: 28, marginRight: -2 }}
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
};

export default LessonHeader;
