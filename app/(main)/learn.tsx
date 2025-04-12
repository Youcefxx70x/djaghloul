import { Link, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, View ,Text, FlatList} from 'react-native';
import Loading from '~/components/anim/Loading';

import CourseHeader from '~/components/CourseHeader';
import Unit from '~/components/main/learn/Unit';
import MainContainer from '~/components/main/MainContainer';
import { Button } from '~/components/ui/button';
import { getCourseProgress, getUnits, getUserProgress } from '~/db/queries';
import useGet from '~/db/useGet';



const Learn = () => {
  const router=useRouter()
    const {data,isLoading}:{data:any,isLoading:boolean}=useGet([getUserProgress,getUnits,getCourseProgress])
    if(!data || isLoading){
      
      return(
        <MainContainer>
          <View className="flex-1 items-center justify-center">
              <Loading />
          </View>
        </MainContainer>
      )
    }
   
    const [userProgress, units,courseProgress] = data;
    
    if(!userProgress|| !courseProgress ){
      router.replace('./courses')
    }

  
  
    return (
        <MainContainer>
            <CourseHeader title={userProgress?.active_course.title}/>
        
        <FlatList
        data={units}
        keyExtractor={(item:any) => item.id}
        renderItem={({ item }) => <Unit key={item.id} id={item.id} order={item.order} description={item.description} title={item.title} lessons={item.lessons} activeLesson={courseProgress.activeLesson}></Unit>}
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
        </MainContainer>
    );
}

const styles = StyleSheet.create({})

export default Learn;
