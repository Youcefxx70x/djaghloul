import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
import { router } from 'expo-router';

import SelectChallenge from './challenges/SelectChallenge';
import SelectFillChallenge from './challenges/SelectFillChallenge';
import MatchChallenge from './challenges/MatchChallenge';
import DragDropChallenge from './challenges/DragAndDropChallenge';
import OrderChallenge from './challenges/OrderChallenge';
import DragAndDropMultiple from './challenges/DragAnd DropMultiple';
import Header from './Header';
import Footer from './Footer';
import { useSoundEffect } from '~/lib/useSoundEffects';
import { upsertChallengeProgress } from '~/actions/upsertChallengeProgress';



type Props = {
  initialLessonId: number;
  initialLessonChallenges: any[];
  initialHearts: number;
  initialPercentage?: number;
  userProgress:any;
  refetch:()=>void
};

const Quiz: React.FC<Props> = ({
  initialLessonId,
  initialLessonChallenges,
  initialHearts,
  initialPercentage =0,
  refetch
}) => {
  //const [currentIndex, setCurrentIndex] = useState(0); step 0
  const [hearts, setHearts] = useState(initialHearts);
  const [percentage, setPercentage] = useState(initialPercentage);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [challenges, setChallenges] = useState([...initialLessonChallenges]);
 
  /*
    to be done ...no set challenges
    find initial challenge index by its completion
    assign the first challenge 

  */ 
  const [currentIndex,setCurrentIndex]=useState(()=>{
    const activeIndex=challenges.findIndex((challenge)=>!challenge.completed)
    return activeIndex===-1?0:activeIndex
  })
  const challenge=challenges[currentIndex]

  // Animation
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(initialPercentage)).current;

  // Sound Hooks
  const { play: playCorrectSound } = useSoundEffect(require('~/assets/sounds/correct.wav'));
  const { play: playIncorrectSound } = useSoundEffect(require('~/assets/sounds/incorrect.wav'));
  const { play: playCompleteSound } = useSoundEffect(require('~/assets/sounds/correct.wav'));

  // Update progress bar
  useEffect(() => {
    const done = challenges.filter(c => c.completed).length;
    const newPct = (done / challenges.length) * 100;
    Animated.timing(progressAnim, {
      toValue: newPct,
      duration: 500,
      useNativeDriver: false,
    }).start();
    setPercentage(newPct);
  }, [challenges]);

  // Handle answer and feedback + sounds
  const handleAnswer = (isCorrect: boolean, id: number) => {
    // show overlay
    setFeedback(isCorrect ? 'Correct!' : 'Try again!');

    // play sound
    if (isCorrect) {
      playCorrectSound();
    } else {
      playIncorrectSound();
    }

    // animate overlay
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.delay(600),
      Animated.timing(fadeAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start();

    // update state
    if (isCorrect) {
      //setChallenges(prev => prev.map(c => c.id === id ? { ...c, completed: true } : c));
      upsertChallengeProgress(challenge.id,refetch)
      setPercentage((prev)=>prev+100/challenges.length)
    } else {
      setHearts(h => Math.max(0, h - 1));
    }
  };

  const renderCurrent = () => {
    const curr = challenge
    if (!curr) return null;
    const props = { challenge: curr, onAnswer: handleAnswer ,checkBtnDisplay:!!!feedback };
    switch (curr.type) {
      case 'SELECT': return <SelectChallenge {...props} />;
      case 'SELECT_FILL': return <SelectFillChallenge {...props} />;
      case 'MATCH': return <MatchChallenge {...props} />;
      case 'DRAG_DROP': return <DragDropChallenge {...props} />;
      case 'ORDER': return <OrderChallenge {...props} />;
      case'DRAG_DROP_MULTIPLE' :return <DragAndDropMultiple {...props}/>
      default: return <Text className="text-red-500 text-center">Unsupported</Text>;
    }
  };

  // Footer logic triggers on overlay press
  const footerStatus = feedback === 'Correct!' ? 'correct' : 'wrong';
  const onFooterPress = () => {
    if (feedback === 'Correct!') {
      // advance or finish
      if (currentIndex < challenges.length - 1) {
        setCurrentIndex(i => i + 1);
      } else if (currentIndex === challenges.length - 1) {
        playCompleteSound();
        setTimeout(() => router.push('/learn'), 500);
      }
    }
    // hide overlay for both
    setFeedback(null);
  };

  return (
    <>
      <Header percentage={percentage} hearts={hearts} hasActiveSubscription={false} />
      
      <View className="flex-1 bg-white">
        <View className="flex-1 p-4">{renderCurrent()}</View>

        {/* Feedback Overlay */}
        {!!feedback && (
          <Animated.View
            className="absolute inset-0 items-center justify-center"
            style={{
              backgroundColor: feedback === 'Correct!'
                ? 'rgba(34,197,94,0.9)'
                : 'rgba(239,68,68,0.9)',
              opacity: fadeAnim,
              zIndex: 1000,
            }}
          >
            <Text className="text-4xl font-bold text-white mb-2">{feedback}</Text>
            {feedback === 'Try again!' && hearts <= 1 && (
              <Text className="text-xl text-white">Out of hearts!</Text>
            )}
          </Animated.View>
        )}

        {/* Footer */}
        {!!feedback && (
          <Footer
            status={footerStatus}
            disabled={false}
            onCheck={onFooterPress}
            lessonId={initialLessonId}
          />
        )}
      </View>
    </>
  );
};

export default Quiz;
