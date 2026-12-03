import React, { useContext, useEffect } from 'react';
import MainContainer from '~/components/common/MainContainer';
import { useLocalSearchParams } from 'expo-router';
import useGet from '~/db/useGet';
import { getLesson, getUserProgress } from '~/db/queries';
import LoadingLottie from '~/components/common/anim/LoadingLottie';
import Quiz from '../components/Quiz';
import { MainContext } from '~/providers/MainContextProvider';
import PracticeModal from '../dialogs/PracticeModal';
import { usePractiseModal } from '~/store/store';

const LessonDetailPage = () => {
  const params = useLocalSearchParams();
  const { lessonId } = params;
  const { data, isLoading }: any = useGet([
    () => getLesson(Number(lessonId)),
    getUserProgress,
  ]);
  const { setRefresh, refetch } = useContext(MainContext);
  const open = usePractiseModal(state => state.open);

  useEffect(() => {
    open();
  }, []);

  if (!data || isLoading) {
    return <LoadingLottie />;
  }

  const [lesson, userProgress] = data;
  const initialPercentage =
    (lesson.challenges.filter((challenge: any) => challenge.completed).length * 100) /
    lesson.challenges.length;

  return (
    <MainContainer>
      <PracticeModal />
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

export default LessonDetailPage;
