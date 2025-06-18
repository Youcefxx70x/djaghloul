import { StyleSheet, View, Text, FlatList, ImageBackground } from 'react-native';
import { lessons } from '~/db/schema';
import UnitBanner from './UnitBanner';
import LessonButton from './LessonButton';
import { hp, wp } from '~/helpers/common';
import LottieView from 'lottie-react-native';

// Define color schemes for units
const unitColors = [
  '#353535', // black
  '#9B5DE5', // purple
  '#FF3366', // pink
  '#22C55E', // green
  'orange'  // bright blue
];

type props = {
  id: number;
  order: number;
  description: string;
  title: string;
  lessons: (typeof lessons.$inferSelect & { completed: boolean, id: number, title: string }[]);
  activeLesson: typeof lessons.$inferSelect,
  activeLessonPercentage: number
}

const Unit = ({ id, order, description, title, lessons, activeLesson, activeLessonPercentage }: props) => {
  const color = unitColors[order % unitColors.length];
  console.warn("lessons", lessons)
   console.warn("lesson active",activeLesson)
   console.warn("lesson per", activeLessonPercentage);

  return (    <ImageBackground
      source={require('@/assets/images/tools.png')}
      style={[styles.background, { backgroundColor: color + '10' , borderWidth:3, borderColor:color}]} // Adding 20 for 12% opacity
      imageStyle={[styles.imageStyle, { opacity: 0.1 }]} // Reducing tool image opacity
    >
      <UnitBanner title={title} description={description} color={color} />
      <View className="flex items-center flex-col relative">        {(() => {
          // Array of all lottie animations
          const lotties = [
            require('@/assets/lotties/panda.json'),
            require('@/assets/lotties/fox.json'),
            require('@/assets/lotties/c.json'),
            require('@/assets/lotties/bouma.json'),
            require('@/assets/lotties/catball.json'),
          ];
          
          // Select lottie based on unit order (cycling through 0-4)
          const selectedLottie = lotties[order % 5];
          
          return (
            <LottieView
              source={selectedLottie}
              autoPlay
              loop
              style={[
                { 
                  width: wp(32), 
                  height: hp(15), 
                  position: 'absolute',
                },
                order % 2 === 0
                  ? { top: hp(1), left: wp(0) }  // top-left for even numbered units
                  : { top: hp(1), left: wp(0)}  // bottom-right for odd numbered units
              ]}
            />
          );
        })()}
        <FlatList
          data={lessons}
          keyExtractor={(item: any) => item.id}
          renderItem={({ item, index }) => {
            const isCurrent: boolean = item.id === activeLesson?.id
            const isLocked: boolean = !item.completed && !isCurrent
            return <LessonButton 
              id={item.id} 
              index={index} 
              totalCount={lessons.length - 1} 
              current={isCurrent} 
              locked={isLocked} 
              percentage={activeLessonPercentage || 0} 
              title={item.title}
              color={color}
            />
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
}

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
