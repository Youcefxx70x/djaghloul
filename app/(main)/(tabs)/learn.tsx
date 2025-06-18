import { Link, useRouter } from 'expo-router';
import { useContext, useEffect, useState } from 'react';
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
import { MainContext } from '~/components/context/Context';
import { AuthContext } from '~/components/guard/SessionProvider';
import { hp, wp } from '~/helpers/common';






const Learn = () => {
  const router = useRouter()
  const [showDrawer, setShowDrawer] = useState(false);
 const {data,isLoading,refetch,}=useContext(MainContext);
   const {profile, refetch: profile_refetch  } = useContext(AuthContext);
 

  if (!profile ||!data || isLoading) {

    return (

      <LoadingLottie />

    )
  }

  


  const [userProgress, units, courseProgress, courses, lessonPercentage] = data;

  if (!userProgress || !courseProgress || !courses) {
    router.replace("/courses")
  }


  
  const avatarUrl = profile?.avatar_url;

  console.warn("units", units);



  return (
    <MainContainer>
      <LearnHeaderBar userProgress={userProgress} setShowDrawer={setShowDrawer} refetch={refetch} avatar_url={avatarUrl}/>
      <CoursesDrawer showDrawer={showDrawer} setShowDrawer={setShowDrawer} courses={courses} refetch={refetch} userProgress={userProgress} />
      <CourseHeader title={userProgress?.active_course.title} />
      <View style={{ flex: 1, paddingBottom: hp(5),paddingHorizontal:wp(1) }} >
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
