import { useContext } from 'react';
import MainContainer from '~/components/common/MainContainer';
import Quiz from '../components/Quiz';
import { getLesson, getUserProgress } from '~/db/queries';
import useGet from '~/db/useGet';
import LoadingLottie from '~/components/common/anim/LoadingLottie';
import { MainContext } from '~/providers/MainContextProvider';
import { useDailyLessonTimer } from '../hooks/useDailyLessonTimer';

const LessonPage = () => {
  const { data, isLoading }: any = useGet([getLesson, getUserProgress]);
  const { setCounter, updateQuestCounter, refetch, setRefresh } = useContext(MainContext);

  useDailyLessonTimer(setCounter, updateQuestCounter);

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

export default LessonPage;
