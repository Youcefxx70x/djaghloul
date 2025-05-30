import { useContext, useEffect, useState } from 'react';
import { View } from 'react-native';
import MainContainer from '~/components/main/MainContainer';
import Quiz from '~/components/lesson/Quiz';
import { getLesson, getUserProgress } from '~/db/queries';
import useGet from '~/db/useGet';
import Loading from '~/components/anim/Loading';
import { StatusBar } from 'expo-status-bar';
import LoadingLottie from '~/components/anim/LoadingLottie';
import { MainContext } from '~/components/context/Context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const COUNTER_KEY = 'daily_counter';
const DATE_KEY = 'last_updated_date';

const Index = () => {
  const { data,  isLoading }:any = useGet([getLesson, getUserProgress]);
  const { setCounter, updateQuestCounter,refetch,setRefresh } = useContext(MainContext);

  useEffect(() => {
    const loadCounter = async () => {
      const storedDate = await AsyncStorage.getItem(DATE_KEY);
      const today = new Date().toDateString();

      if (storedDate !== today) {
        // New day → reset counter
        await AsyncStorage.setItem(COUNTER_KEY, '0');
        await AsyncStorage.setItem(DATE_KEY, today);
        setCounter(0);
      } else {
        // Same day → restore counter
        const storedCounter = await AsyncStorage.getItem(COUNTER_KEY);
        if (storedCounter !== null) {
          setCounter(Number(storedCounter));
        }
      }
    };

    loadCounter();
  }, []);

  // Time tracking
  useEffect(() => {
    const startTime = Date.now();

    return () => {
      const endTime = Date.now();
      const elapsedMs = endTime - startTime;
      const elapsedMinutes = Math.floor(elapsedMs / 60000);

      // Update both counters
      setCounter((prev: number) => {
        const newCounter = prev + elapsedMinutes;
        AsyncStorage.setItem(COUNTER_KEY, newCounter.toString());
        return newCounter;
      });

      // Update quest counter
      if (elapsedMinutes > 0) {
        updateQuestCounter(elapsedMinutes);
      }
    };
  }, []);

  if (!data || isLoading) {
    return <LoadingLottie/>;
  }

  const [lesson,userProgress] = data;
  const initialPercentage = ((lesson.challenges.filter((challenge:any)=>challenge.completed).length)*100)/lesson.challenges.length;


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

export default Index;

/*
const [lesson,userProgress,userSubscription]=await Promise.all([lessonData,userProgressData,userSubscriptionData])
 <Quiz initialLessonId={lesson.id} initialLessonChallenges={lesson.challenges} initialHearts={userProgress.hearts} initialPercentage={initialPercentage} userSubcription={userSubscription}/>
 */


 /*const temporaryChallenges = [
  {
    id: 1,
    type: 'SELECT',
    question: 'Where is the red bag?',
    imageUrl: require('../../assets/images/childe.png'),
    completed: false,
    challengeOptions: [
      { id: 1, text: 'in front', correct: true },
      { id: 2, text: 'Behind', correct: false },
    
    ],
  },
  {
    id: 6,
    type: 'SELECT',
    question: 'What color is the sky on a clear day?',
    imageUrl: require('../../assets/images/childe.png'),
    completed: false,
    challengeOptions: [
      { id: 16, text: 'Red', correct: false },
      { id: 17, text: 'Blue', correct: true },
      { id: 18, text: 'Green', correct: false },
      { id: 18, text: 'Green', correct: false },
      
    ],
  },
  // Existing Challenges

  {
    id:0,
    type:'DRAG_DROP_MULTIPLE',
    question:"3+_+4+_+5=20",
    completed:false,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2}],
      options:[{value:3},{value:5},{value:4}],
      correct:[[{zone:1,value:3},{zone:2,value:5}],[{zone:1,value:5},{zone:2,value:3}]]

    },
  }
  /*{
    id: 0,
    type: 'MATCH',
    question: 'Match the numbers to their images',
    completed: false,
    challengeData: {
      left: [
        { value: '1', image: require('../../assets/images/one.jpg') },
        { value: '2', image: require('../../assets/images/two.jpg') },
        { value: '3', image: require('../../assets/images/three.jpg') },
        { value: '4', image: require('../../assets/images/four.jpg') },
        { value: '5', image: require('../../assets/images/five.jpg') },
      ],
      right: [
        { value: '1', image: require('../../assets/images/1.png') },
        { value: '2', image: require('../../assets/images/2.png') },
        { value: '3', image: require('../../assets/images/3.png') },
        { value: '4', image: require('../../assets/images/4.png') },
        { value: '5', image: require('../../assets/images/5.png') },
      ],
      pairs: [
        { left: '1', right: '1' },
        { left: '2', right: '2' },
        { left: '3', right: '3' },
        { left: '4', right: '4' },
        { left: '5', right: '5' },
      ]
    }
  },
  
  {
    id: 1,
    type: 'MATCH',
    question: 'Match the numbers to their words',
    completed: false,
    challengeData: {
      left: [
        { value: '1' },
        { value: '2' }
      ],
      right: [
        { value: 'One' },
        { value: 'Two' }
      ],
      pairs: [
        { left: '1', right: 'One' },
        { left: '2', right: 'Two' }
      ]
    }
  }
  /*{
    id: 1,
    type: 'SELECT',
    question: 'Where is the red bag?',
    imageUrl: require('../../assets/images/childe.png'),
    completed: false,
    challengeOptions: [
      { id: 1, text: 'in front', correct: true },
      { id: 2, text: 'Behind', correct: false },
    
    ],
  },

  {
    id:1,
    type:'DRAG_DROP_MULTIPLE',
    question: '2 + _ = 5',
    completed:false,
    challengeData: {
      dropZones: [{ position: 1 }],
      options:[{value:2},{value:3},{value:4},{value:"france"}],
      correct:[{zone:1,value:"france"}]

    },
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
    challengeData: {
      left: [
        { value: '1' },
        { value: '2' }
      ],
      right: [
        { value: 'One' },
        { value: 'Two' }
      ],
      pairs: [
        { left: '1', right: 'One' },
        { left: '2', right: 'Two' }
      ]
    }
  },
  {
    id: 4,
    type:"MATCH",
    question: 'Match the words to their numbers',
    completed: false,
    challengeData: {
      left: [
        { value: 'one',   image: require('../../assets/images/one.jpg')   },
        { value: 'two',   image: require('../../assets/images/two.jpg')   },
        { value: 'three', image: require('../../assets/images/three.jpg') },
        { value: 'four',  image: require('../../assets/images/four.jpg')  },
        { value: 'five',  image: require('../../assets/images/five.jpg')  },
      ],
      right: [
        { value: '1', image: require('../../assets/images/1.png') },
        { value: '2', image: require('../../assets/images/2.png') },
        { value: '3', image: require('../../assets/images/3.png') },
        { value: '4', image: require('../../assets/images/4.png') },
        { value: '5', image: require('../../assets/images/5.png') },
      ],
      pairs: [
        { left: 'one',   right: '1' },
        { left: 'two',   right: '2' },
        { left: 'three', right: '3' },
        { left: 'four',  right: '4' },
        { left: 'five',  right: '5' },
      ]
    }
  }
  ,
  
  {
    id: 4,
    type: 'DRAG_DROP',
    question: 'We need 150 Dzd',
    challengeData: { dropZones: ['Box 1'],
      type:'addition',
      options:[{text:'20'},{text:'30'},{text:'100'},{text:'10'}],
      correctAnswer:150
     },
    completed: false,
    challengeOptions: [
      { id: 11, text: '1' },
      { id: 12, text: '2' },
    ],
  },
  {
    id: 5,
    type: 'ORDER',
    question: 'Arrange these numbers in ascending order:',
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
*/