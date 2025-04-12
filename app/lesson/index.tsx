import React from 'react';
import { View } from 'react-native';
import MainContainer from '~/components/main/MainContainer';
import Quiz from '~/components/lesson/Quiz';
import { getLesson, getUserProgress } from '~/db/queries';
import useGet from '~/db/useGet';
import Loading from '~/components/anim/Loading';

const temporaryChallenges = [
  // Existing Challenges
  {
    id: 1,
    type: 'SELECT',
    question: 'Count the apples: 🍎🍎🍎',
    imageUrl: 'https://example.com/apples_3.png',
    completed: false,
    challengeOptions: [
      { id: 1, text: '2', correct: false },
      { id: 2, text: '3', correct: true },
      { id: 3, text: '4', correct: false },
    ],
  },
  {
    id: 2,
    type: 'SELECT_FILL',
    question: '2 + _ = 5',
    challengeData: { blankPosition: 'middle' },
    completed: false,
    challengeOptions: [
      { id: 4, text: '2', correct: false },
      { id: 5, text: '3', correct: true },
      { id: 6, text: '4', correct: false },
    ],
  },
  {
    id: 3,
    type: 'MATCH',
    question: 'Match the numbers to their words',
    completed: false,
    challengeOptions: [
      { id: 7, text: '1' },
      { id: 8, text: 'One' },
      { id: 9, text: '2' },
      { id: 10, text: 'Two' },
    ],
  },
  {
    id: 4,
    type: 'DRAG_DROP',
    question: 'Drag the numbers to the correct box',
    challengeData: { dropZones: ['Box 1'] },
    completed: false,
    challengeOptions: [
      { id: 11, text: '1' },
      { id: 12, text: '2' },
    ],
  },
  {
    id: 5,
    type: 'ORDER',
    question: 'Arrange these numbers in ascending order: 3, 1, 2',
    completed: false,
    challengeOptions: [
      { id: 13, text: '3', order: 2 },
      { id: 14, text: '1', order: 0 },
      { id: 15, text: '2', order: 1 },
    ],
  },
  {
    id: 6,
    type: 'SELECT',
    question: 'What color is the sky on a clear day?',
    completed: false,
    challengeOptions: [
      { id: 16, text: 'Red', correct: false },
      { id: 17, text: 'Blue', correct: true },
      { id: 18, text: 'Green', correct: false },
    ],
  },
  {
    id: 7,
    type: 'SELECT_FILL',
    question: '_ - 2 = 3',
    challengeData: { blankPosition: 'start' },
    completed: false,
    challengeOptions: [
      { id: 19, text: '4', correct: false },
      { id: 20, text: '5', correct: true },
      { id: 21, text: '6', correct: false },
    ],
  },
  {
    id: 8,
    type: 'MATCH',
    question: 'Match the shapes to their names',
    completed: false,
    challengeOptions: [
      { id: 22, text: 'Circle' },
      { id: 23, text: '⚪' },
      { id: 24, text: 'Square' },
      { id: 25, text: '⬜' },
    ],
  },
  {
    id: 9,
    type: 'DRAG_DROP',
    question: 'Drag the animal to its home',
    challengeData: { dropZones: ['Nest'] },
    completed: false,
    challengeOptions: [
      { id: 26, text: 'Bird' },
      { id: 27, text: 'Fish' },
    ],
  },
  {
    id: 10,
    type: 'ORDER',
    question: 'Arrange the days in order: Wednesday, Monday, Tuesday',
    completed: false,
    challengeOptions: [
      { id: 28, text: 'Wednesday', order: 2 },
      { id: 29, text: 'Monday', order: 0 },
      { id: 30, text: 'Tuesday', order: 1 },
    ],
  },
  // New Challenges
  {
    id: 11,
    type: 'SELECT',
    question: 'Which animal says "Moo"?',
    completed: false,
    challengeOptions: [
      { id: 31, text: 'Dog', correct: false },
      { id: 32, text: 'Cow', correct: true },
      { id: 33, text: 'Cat', correct: false },
    ],
  },
  {
    id: 12,
    type: 'SELECT_FILL',
    question: '10 - _ = 7',
    challengeData: { blankPosition: 'middle' },
    completed: false,
    challengeOptions: [
      { id: 34, text: '2', correct: false },
      { id: 35, text: '3', correct: true },
      { id: 36, text: '4', correct: false },
    ],
  },
  {
    id: 13,
    type: 'MATCH',
    question: 'Match the colors to their objects',
    completed: false,
    challengeOptions: [
      { id: 37, text: 'Red' },
      { id: 38, text: 'Apple' },
      { id: 39, text: 'Blue' },
      { id: 40, text: 'Sky' },
    ],
  },
  {
    id: 14,
    type: 'DRAG_DROP',
    question: 'Drag the fruit to the basket',
    challengeData: { dropZones: ['Basket'] },
    completed: false,
    challengeOptions: [
      { id: 41, text: 'Apple' },
      { id: 42, text: 'Car' },
    ],
  },
  {
    id: 15,
    type: 'ORDER',
    question: 'Arrange these numbers in descending order: 5, 2, 8',
    completed: false,
    challengeOptions: [
      { id: 43, text: '5', order: 1 },
      { id: 44, text: '2', order: 2 },
      { id: 45, text: '8', order: 0 },
    ],
  },
  {
    id: 16,
    type: 'SELECT',
    question: 'Count the stars: ⭐⭐⭐⭐',
    imageUrl: 'https://example.com/stars_4.png',
    completed: false,
    challengeOptions: [
      { id: 46, text: '3', correct: false },
      { id: 47, text: '4', correct: true },
      { id: 48, text: '5', correct: false },
    ],
  },
  {
    id: 17,
    type: 'SELECT_FILL',
    question: '3 + 4 = _',
    challengeData: { blankPosition: 'end' },
    completed: false,
    challengeOptions: [
      { id: 49, text: '6', correct: false },
      { id: 50, text: '7', correct: true },
      { id: 51, text: '8', correct: false },
    ],
  },
  {
    id: 18,
    type: 'MATCH',
    question: 'Match the animals to their sounds',
    completed: false,
    challengeOptions: [
      { id: 52, text: 'Dog' },
      { id: 53, text: 'Woof' },
      { id: 54, text: 'Cat' },
      { id: 55, text: 'Meow' },
    ],
  },
  {
    id: 19,
    type: 'DRAG_DROP',
    question: 'Drag the shape to the correct spot',
    challengeData: { dropZones: ['Circle Spot'] },
    completed: false,
    challengeOptions: [
      { id: 56, text: '⚪' },
      { id: 57, text: '⬜' },
    ],
  },
  {
    id: 20,
    type: 'ORDER',
    question: 'Arrange the months in order: March, January, February',
    completed: false,
    challengeOptions: [
      { id: 58, text: 'March', order: 2 },
      { id: 59, text: 'January', order: 0 },
      { id: 60, text: 'February', order: 1 },
    ],
  },

  
];

const temporaryLesson = {
  id: 1,
  challenges: temporaryChallenges,
};

const temporaryUserProgress = {
  hearts: 5,
  points: 0,
  userId: 'test-user',
};

const Index = () => {
  const { data, refetch, isLoading } = useGet([getLesson, getUserProgress]);

  if (!data || isLoading) {
    return (
      <MainContainer>
        <View className="flex-1 items-center justify-center">
          <Loading />
        </View>
      </MainContainer>
    );
  }

  return (
    <MainContainer>
      <Quiz
        initialLessonId={temporaryLesson.id}
        initialLessonChallenges={temporaryLesson.challenges}
        initialHearts={temporaryUserProgress.hearts}
        initialPercentage={0}
        userProgress={temporaryUserProgress}
      />
    </MainContainer>
  );
};

export default Index;