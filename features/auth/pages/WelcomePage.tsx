import { useRouter } from 'expo-router';
import { Text, View, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '~/components/ui/button';
import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '~/providers/SessionProvider';
import Loading from '~/components/common/anim/Loading';
import { getUserProgress } from '~/db/queries';
import useGet from '~/db/useGet';
import MainContainer from '~/components/common/MainContainer';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import LottieView from 'lottie-react-native';
import { hp, wp } from '~/lib/helpers/common';

export default function WelcomePage() {
  const { data, isLoading }: { data: any; isLoading: boolean; refetch: () => void } = useGet([getUserProgress]);
  const { session, finalizedOnboarding, loading } = useContext(AuthContext);
  const [disabled] = useState(false);
  const [, setReplace] = useState(true);
  const opacity = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));
  const router = useRouter();

  useEffect(() => {
    if (data && session && !isLoading) {
      const [userProgress] = data;
      if (finalizedOnboarding && userProgress?.active_course_id) {
        router.replace('/learn');
      } else {
        setReplace(false);
      }
    }
  }, [data, isLoading, loading]);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 1000 }, () => {
      opacity.value = withDelay(1000, withTiming(0, { duration: 700 }));
    });
  }, []);

  const MainBtns = () => (
    <View className="gap-y-4">
      {session ? (
        finalizedOnboarding && !loading ? (
          <Button
            variant="primary"
            size="lg"
            className="w-[60%] h-16 mx-auto bg-orange-500 border-orange-500"
            onPress={() => {
              router.push('./courses');
            }}
          >
            <Text className="text-white text-2xl ">الدخول</Text>
          </Button>
        ) : (
          <Button
            variant="super"
            size="lg"
            className="w-[60%] h-16 mx-auto"
            onPress={() => {
              router.push('./registration/signUp');
            }}
          >
            <Text className="text-white text-2xl">اكمال الحساب</Text>
          </Button>
        )
      ) : (
        <>
          <Button
            variant="primary"
            size="lg"
            className="w-[60%] h-16 mx-auto bg-orange-500 border-orange-500"
            onPress={() => {
              router.push('./registration/signUp');
            }}
            disabled={disabled}
          >
            <Text className="text-white text-2xl">البداية</Text>
          </Button>
          <Button
            size="lg"
            variant="primaryOutline"
            className="w-[60%] h-16 mx-auto border-orange-500"
            onPress={() => {
              router.push('./registration/signIn');
            }}
          >
            <Text className="text-2xl text-orange-500">لدي حساب</Text>
          </Button>
        </>
      )}
    </View>
  );

  if (isLoading || loading) {
    return (
      <MainContainer>
        <View className="flex-1 items-center justify-center">
          <View className="">
            <Animated.View style={animatedStyle} className="items-center justify-center">
              <Text className="font-lalezar text-slate-700 text-[62px]   text-center">ماتشي</Text>
              <Image
                source={require('@/assets/imgs/path.png')}
                resizeMode="contain"
                className="absolute w-[160px] h-[20px]  -bottom-2   "
              />
            </Animated.View>
          </View>
        </View>
      </MainContainer>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gradient-to-b from-lime-100 from-0% via-green-50 via-50% to-green-300 to-100%">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 flex justify-around ">
          <View>
            <View>
              <LottieView
                source={require('@/assets/lotties/matchy.json')}
                autoPlay
                loop
                style={{ width: wp(50), height: hp(28), alignSelf: 'center' }}
              />
              <Text className="font-lalezar text-slate-700 text-5xl pt-4  text-center">ماتشي</Text>
              <Image
                source={require('@/assets/imgs/path.png')}
                resizeMode="contain"
                className="absolute w-[128px] h-[15px]  -bottom-2  right-[120px] "
              />
            </View>
          </View>

          <View>{loading ? <Loading /> : <MainBtns />}</View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
