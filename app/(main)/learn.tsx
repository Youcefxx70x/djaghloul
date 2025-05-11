import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import Loading from '~/components/anim/Loading';
import LoadingLottie from '~/components/anim/LoadingLottie';
import Headerbar from "@/components/HeaderBar"
import CourseHeader from '~/components/CourseHeader';
import Unit from '~/components/main/learn/Unit';
import MainContainer from '~/components/main/MainContainer';
import CourseModal from '~/components/modals/CourseModal';
import CoursesDrawer from '~/components/modals/CoursesDrawer';
import { Button } from '~/components/ui/button';
import { getCourseProgress, getCourses, getLessonPercentage, getUnits, getUserProgress } from '~/db/queries';
import useGet from '~/db/useGet';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';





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
      <Headerbar 
      first={<View style={styles.iconRow}>
         <Image source={require("../../assets/icons/heart.png")} style={styles.icon}/>
      <Text style={[styles.iconText, { color: "red" }]}>{userProgress.hearts}</Text>
      </View>
    }
      middle={
        <TouchableOpacity onPress={() => router.push("/profile/profile")} style={styles.topBar}>
      <Image source={require("../../assets/images/garcon.png")} style={styles.avatar}></Image>
      </TouchableOpacity>}
      last={ <TouchableOpacity onPress={() => setShowDrawer(true)} >
      <Feather name="book" size={24} color="white" style={{padding:5, borderRadius:10,backgroundColor:"grey"}} />
    </TouchableOpacity>
    }
      >
        
      </Headerbar>


      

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

        />
      </View>
    </MainContainer>
  );
}

const styles = StyleSheet.create({
  topBar: {
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 5,
    borderRadius: 25,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 28,
    height: 28,
    marginRight: 4,
  },
  iconText: {
    fontSize: 25,
    color: 'black',
    // fontFamily: 'Lalezar',
    fontFamily: "Lalezar_400Regular",

  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'black',
    backgroundColor: 'white',
  },
})

export default Learn;
