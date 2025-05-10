import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, View ,Text, FlatList} from 'react-native';
import Loading from '~/components/anim/Loading';
import LoadingLottie from '~/components/anim/LoadingLottie';

import CourseHeader from '~/components/CourseHeader';
import Unit from '~/components/main/learn/Unit';
import MainContainer from '~/components/main/MainContainer';
import CourseModal from '~/components/modals/CourseModal';
import CoursesDrawer from '~/components/modals/CoursesDrawer';
import { Button } from '~/components/ui/button';
import { getCourseProgress, getCourses, getLessonPercentage, getUnits, getUserProgress } from '~/db/queries';
import useGet from '~/db/useGet';





const Learn = () => {
  const router=useRouter()
  const [showDrawer, setShowDrawer] = useState(false);
    const {data,isLoading,refetch}:{data:any,isLoading:boolean,refetch:()=>void}=useGet([getUserProgress,getUnits,getCourseProgress,getCourses,getLessonPercentage])
    
    if(!data || isLoading){
      
      return(
       
          <LoadingLottie />
         
      )
    }

   
    const [userProgress, units,courseProgress,courses,lessonPercentage] = data;
    
    if(!userProgress|| !courseProgress ){
      router.replace("/courses")
    }

    
  
    return (
        <MainContainer>
        
            <CoursesDrawer showDrawer={showDrawer} setShowDrawer={setShowDrawer} courses={courses} refetch={refetch} userProgress={userProgress}/>
            <CourseHeader title={userProgress?.active_course.title} setShowDrawer={setShowDrawer}/>
        <View className="flex-1 px-8">
        <FlatList
        data={units}
        keyExtractor={(item:any) => item.id}
        renderItem={({ item }) => <Unit key={item.id} id={item.id} order={item.order} description={item.description} title={item.title} lessons={item.lessons} activeLesson={courseProgress.activeLesson} activeLessonPercentage={lessonPercentage}></Unit>}
        ListEmptyComponent={
          <View className=" h-full items-center mt-10 justify-center">
            <Text className="text-gray-500 text-3xl font-lalezar">Nothing was found</Text>
            <Button variant="danger"><Link href="./courses">go back</Link></Button>
          </View>
        }
        ItemSeparatorComponent={() => <View className="h-4" />}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        
      />
      </View>
        </MainContainer>
    );
}

const styles = StyleSheet.create({})

export default Learn;
