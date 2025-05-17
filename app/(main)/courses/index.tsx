import { useRouter } from 'expo-router';
import React, { useContext, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { upsertUserProgress } from '~/actions/user-progress';
import LoadingLottie from '~/components/anim/LoadingLottie';
import { MainContext } from '~/components/context/Context';

import List from '~/components/main/courses/List';
import MainContainer from '~/components/main/MainContainer';
import { getCourses, getUserProgress } from '~/db/queries';
import useGet from '~/db/useGet';

const Courses = () => {
  const [pending,setPending]=useState(false)
  const router=useRouter()
  const {data,isLoading,refetch}=useContext(MainContext)

  //const { data,refetch }:{data:any,refetch:()=>void} = useGet([getCourses, getUserProgress]);

if (!data || isLoading) return <LoadingLottie/>;
//const [courses, userProgress] = data;
const courses=data[3]
const userProgress=data[0]
console.log(userProgress)



  const onPress = async (id: number) => {
    setPending(true)
    await upsertUserProgress(id)
    await refetch()
    setPending(false)
    router.replace('/learn');

  };

  return (
    <MainContainer>
      <FlatList
        data={courses}
        keyExtractor={(item:any) => item.id}
        renderItem={({ item }) => <List Press={onPress} item={item} activeCourseId={userProgress?.active_course_id} disabled={pending} hor={false}/>}
        ListEmptyComponent={
          <View className="items-center mt-10">
            <Text className="text-gray-500">Nothing was found</Text>
          </View>
        }
        ItemSeparatorComponent={() => <View className="h-4" />}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      />
    </MainContainer>
  );
};

export default Courses;
