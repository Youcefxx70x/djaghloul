import React from 'react';
import { StyleSheet, View, Text, FlatList, ImageBackground } from 'react-native';
import { lessons } from '~/db/schema';
import UnitBanner from './UnitBanner';
import LessonButton from './LessonButton';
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
  return (
    <ImageBackground
      source={require('@/assets/images/tools.png')}      // adjust path to your image
      style={styles.background}
      imageStyle={styles.imageStyle}
    >
      <UnitBanner title={title} description={description} />
      <View className="flex items-center flex-col relative">
        <FlatList
          data={lessons}
          keyExtractor={(item: any) => item.id}
          renderItem={({ item, index }) => {
            const isCurrent: boolean = item.id === activeLesson?.id
            const isLocked: boolean = !item.completed && !isCurrent
            return (
              <>(                                  <LessonButton id={item.id} index={index} totalCount={lessons.length - 1} current={isCurrent} locked={isLocked} percentage={activeLessonPercentage || 0} title={item.title} />
                <LessonButton id={item.id} index={index} totalCount={lessons.length - 1} current={isCurrent} locked={isLocked} percentage={activeLessonPercentage || 0} title={item.title} />
                )</>


            )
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
  },
  imageStyle: {
    borderRadius: 12,
    opacity: 0.2,
  },
}
);



export default Unit;
