import React, { useContext } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import MainContainer from '~/components/main/MainContainer';
import { useLocalSearchParams } from 'expo-router';
import useGet from '~/db/useGet';
import { getLesson, getUserProgress } from '~/db/queries';
import LoadingLottie from '~/components/anim/LoadingLottie';
import Quiz from '~/components/lesson/Quiz';
import { MainContext } from '~/components/context/Context';

const LessonId = () => {
  const params = useLocalSearchParams();
  const { lessonId } = params;
  const { data, refetch, isLoading }: any = useGet([
    () => getLesson(Number(lessonId)),
    getUserProgress,
  ]);
  const { setRefresh } = useContext(MainContext); // Move useContext here

  if (!data || isLoading) {
    return <LoadingLottie />;
  }

  const [lesson, userProgress] = data;
  const initialPercentage =
    (lesson.challenges.filter((challenge: any) => challenge.completed).length * 100) /
    lesson.challenges.length;

  return (
    <MainContainer>
      <Quiz
        initialLessonId={lesson.id}
        initialLessonChallenges={lesson.challenges}
        initialHearts={userProgress.hearts}
        initialPercentage={initialPercentage}
        userProgress={userProgress}
        refetch={refetch}
        setRefresh={setRefresh}
      />
    </MainContainer>
  );
};

const styles = StyleSheet.create({});

export default LessonId;