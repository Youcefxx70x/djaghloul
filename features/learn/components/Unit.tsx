import { StyleSheet, View, Text, FlatList, ImageBackground } from 'react-native';
import { lessons } from '~/db/schema';
import UnitBanner from './UnitBanner';
import LessonButton from './LessonButton';
import { hp, wp } from '~/lib/helpers/common';
import LottieView from 'lottie-react-native';

const unitColors = [
  '#353535',
  '#9B5DE5',
  '#FF3366',
  '#22C55E',
  'orange',
];

const unitLotties = [
  require('@/assets/lotties/panda.json'),
  require('@/assets/lotties/fox.json'),
  require('@/assets/lotties/c.json'),
  require('@/assets/lotties/bouma.json'),
  require('@/assets/lotties/catball.json'),
];

type Props = {
  id: number;
  order: number;
  description: string;
  title: string;
  lessons: (typeof lessons.$inferSelect & { completed: boolean; id: number; title: string })[];
  activeLesson: typeof lessons.$inferSelect;
  activeLessonPercentage: number;
};

const Unit = ({ order, description, title, lessons, activeLesson, activeLessonPercentage }: Props) => {
  const color = unitColors[order % unitColors.length];
  const selectedLottie = unitLotties[order % 5];

  return (
    <ImageBackground
      source={require('@/assets/images/tools.png')}
      style={[
        styles.background,
        { backgroundColor: color + '10', borderWidth: 3, borderColor: color },
      ]}
      imageStyle={[styles.imageStyle, { opacity: 0.1 }]}
    >
      <UnitBanner title={title} description={description} color={color} />
      <View className="flex items-center flex-col relative">
        <LottieView
          source={selectedLottie}
          autoPlay
          loop
          style={{
            width: wp(32),
            height: hp(15),
            position: 'absolute',
            top: hp(1),
            left: wp(0),
          }}
        />
        <FlatList
          data={lessons}
          keyExtractor={(item: any) => item.id}
          renderItem={({ item, index }) => {
            const isCurrent: boolean = item.id === activeLesson?.id;
            const isLocked: boolean = !item.completed && !isCurrent;
            return (
              <LessonButton
                id={item.id}
                index={index}
                totalCount={lessons.length - 1}
                current={isCurrent}
                locked={isLocked}
                percentage={activeLessonPercentage || 0}
                title={item.title}
                color={color}
              />
            );
          }}
          ListEmptyComponent={
            <View className="items-center mt-10">
              <Text className="text-gray-500">Nothing was found</Text>
            </View>
          }
          ItemSeparatorComponent={() => <View className="h-4" />}
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: hp(3),
    borderRadius: 30,
  },
  imageStyle: {
    borderRadius: 12,
    opacity: 0.2,
  },
});

export default Unit;
