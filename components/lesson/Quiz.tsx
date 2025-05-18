import React, { useState, useEffect, useRef, useContext } from 'react';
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
import { useHeartsModal } from '~/store/store';
import { reduceHearts } from '~/actions/user-progress';
import speak from '~/lib/helpers/speak';





type Props = {
  initialLessonId: number;
  initialLessonChallenges: any[];
  initialHearts: number;
  initialPercentage?: number;
  userProgress:any;
  refetch:()=>void;
  setRefresh:(b:boolean)=>void

};

const Quiz: React.FC<Props> = ({
  initialLessonId,
  initialLessonChallenges,
  initialHearts,
  initialPercentage =0,
  refetch,
  setRefresh
}) => {
  //const [currentIndex, setCurrentIndex] = useState(0); step 0
  const [hearts, setHearts] = useState(initialHearts);
  const [percentage, setPercentage] = useState(initialPercentage);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [challenges, setChallenges] = useState([...initialLessonChallenges]);
  const [status,setStatus]=useState("none")
  const {open:openHeartsModal}=useHeartsModal()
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
  /*useEffect(() => {
    const done = challenges.filter(c => c.completed).length;
    const newPct = (done / challenges.length) * 100;
    Animated.timing(progressAnim, {
      toValue: newPct,
      duration: 500,
      useNativeDriver: false,
    }).start();
    setPercentage(newPct);
  }, [challenges]);*/

  useEffect(()=>{
    return ()=>{
      console.log("____________________________________________________________________refetch")
      setRefresh(true)
    }
  },[])

  // Handle answer and feedback + sounds
  const handleAnswer = async (isCorrect: boolean, id: number) => {
    if(hearts<=0){
      openHeartsModal()
      return
    }

    // show overlay
    setFeedback(isCorrect ? 'Correct!' : 'Try again!');
    
    // play sound
    if (isCorrect) {
      await playCorrectSound();
      await speak("صَحيحْ")
    } else {
      await playIncorrectSound();
    }

    // animate overlay
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.delay(600),
      Animated.timing(fadeAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start();
    console.warn(isCorrect)
    // update state
    if (isCorrect) {
      console.warn("hello user")
      //setChallenges(prev => prev.map(c => c.id === id ? { ...c, completed: true } : c));
      const isLast=currentIndex===challenges.length-1
      upsertChallengeProgress(challenge.id,refetch,isLast)
          .then((response) => {
              if (response?.error === "hearts") {
                console.error("missing hearts");
                openHeartsModal();
                return undefined; // Explicitly return undefined
              }
              setPercentage((prev) => prev + 100 / challenges.length);
              return undefined; // Ensure the callback always returns a value
            })
          .catch((error) => {
                  console.error("Error updating challenge progress:", error);
            });
          
      }else{
         reduceHearts(challenge.id).then((response)=>{
          
           if(response?.error==="hearts"){
                console.error("missing hearts")
                openHeartsModal()
                return undefined
         }
          if(!response || !response?.error || response?.error!=="practice"){
                setHearts((prev)=>Math.max(prev-1,0))
              }
        
        }
        
        )
      }
          
          
          }

  const renderCurrent = () => {
    const curr = challenge
    if (!curr) return null;
    const props = { challenge: curr, onAnswer: handleAnswer ,checkBtnDisplay:!!!feedback ,speak};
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
  const onFooterPress = async () => {
    if (feedback === 'Correct!') {
      // advance or finish
      
      if (currentIndex < challenges.length - 1) {
        setCurrentIndex(i => i + 1);
      } else if (currentIndex === challenges.length - 1) {
        await playCompleteSound();
        await refetch()
        router.replace('/learn')
      }
    }
    // hide overlay for both
    setFeedback(null);
  };



  return (
    <>
      <Header percentage={percentage} hearts={hearts} hasActiveSubscription={false} refetch={refetch} />
      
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
            hearts={hearts}
            speak={speak}
          />
        )}
      </View>
    </>
  );
};

export default Quiz;
