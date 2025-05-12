import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import {  View, Text, FlatList} from 'react-native';

import LoadingLottie from '~/components/anim/LoadingLottie';

import CourseHeader from '~/components/CourseHeader';
import Unit from '~/components/main/learn/Unit';
import MainContainer from '~/components/main/MainContainer';

import CoursesDrawer from '~/components/modals/CoursesDrawer';
import { Button } from '~/components/ui/button';
import { getCourseProgress, getCourses, getLessonPercentage, getUnits, getUserProgress } from '~/db/queries';
import useGet from '~/db/useGet';

import LearnHeaderBar from '~/components/main/learn/LearnHeaderBar';






const Learn = () => {
  const router = useRouter()
  const [showDrawer, setShowDrawer] = useState(false);
  const { data, isLoading, refetch }: { data: any, isLoading: boolean, refetch: () => void } = useGet([getUserProgress, getUnits, getCourseProgress, getCourses, getLessonPercentage])

  if (!data || isLoading) {

    return (

      <LoadingLottie />

    )
  }

  


  const [userProgress, units, courseProgress, courses, lessonPercentage] = data;

  if (!userProgress || !courseProgress) {
    router.replace("/courses")
  }




  return (
    <MainContainer>
      <LearnHeaderBar userProgress={userProgress} setShowDrawer={setShowDrawer}/>
      <CoursesDrawer showDrawer={showDrawer} setShowDrawer={setShowDrawer} courses={courses} refetch={refetch} userProgress={userProgress} />
      <CourseHeader title={userProgress?.active_course.title} />
      <View className="flex-1 ">
        <FlatList
          data={units}
          keyExtractor={(item: any) => item.id}
          renderItem={({ item }) => <Unit key={item.id} id={item.id} order={item.order} description={item.description} title={item.title} lessons={item.lessons} activeLesson={courseProgress.activeLesson} activeLessonPercentage={lessonPercentage}></Unit>}
          ListEmptyComponent={
            <View className=" h-full items-center  justify-center">
              <Text className="text-gray-500 text-3xl font-lalezar">Nothing was found</Text>
              <Button variant="danger"><Link href="./courses">go back</Link></Button>
            </View>
          }
          ItemSeparatorComponent={() => <View className="h-4" />}
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
        />
      </View>
    </MainContainer>
  );
}


export default Learn;
