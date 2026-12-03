import { Link, useRouter } from 'expo-router';
import { useContext, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import LoadingLottie from '~/components/common/anim/LoadingLottie';
import MainContainer from '~/components/common/MainContainer';
import { Button } from '~/components/ui/button';
import CourseHeader from '@/features/learn/components/CourseHeader';
import LearnHeaderBar from '@/features/learn/components/LearnHeaderBar';
import Unit from '@/features/learn/components/Unit';
import CoursesDrawer from '@/features/learn/dialogs/CoursesDrawer';
import { MainContext } from '~/providers/MainContextProvider';
import { AuthContext } from '~/providers/SessionProvider';
import { hp, wp } from '~/lib/helpers/common';

const LearnPage = () => {
  const router = useRouter();
  const [showDrawer, setShowDrawer] = useState(false);
  const { data, isLoading, refetch } = useContext(MainContext);
  const { profile } = useContext(AuthContext);

  if (!profile || !data || isLoading) {
    return <LoadingLottie />;
  }

  const [userProgress, units, courseProgress, courses, lessonPercentage] = data;

  if (!userProgress || !courseProgress || !courses) {
    router.replace('/courses');
    return null;
  }

  const avatarUrl = profile?.avatar_url;

  return (
    <MainContainer>
      <LearnHeaderBar
        userProgress={userProgress}
        setShowDrawer={setShowDrawer}
        avatar_url={avatarUrl}
      />
      <CoursesDrawer
        showDrawer={showDrawer}
        setShowDrawer={setShowDrawer}
        courses={courses}
        refetch={refetch}
        userProgress={userProgress}
      />
      <CourseHeader title={userProgress?.active_course.title} />
      <View style={{ flex: 1, paddingBottom: hp(5), paddingHorizontal: wp(1) }}>
        <FlatList
          data={units}
          keyExtractor={(item: any) => item.id}
          renderItem={({ item }) => (
            <Unit
              key={item.id}
              id={item.id}
              order={item.order}
              description={item.description}
              title={item.title}
              lessons={item.lessons}
              activeLesson={courseProgress.activeLesson}
              activeLessonPercentage={lessonPercentage}
            />
          )}
          ListEmptyComponent={
            <View className="h-full items-center justify-center">
              <Text className="text-gray-500 text-3xl font-lalezar">Nothing was found</Text>
              <Button variant="danger">
                <Link href="./courses">go back</Link>
              </Button>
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
};

export default LearnPage;
