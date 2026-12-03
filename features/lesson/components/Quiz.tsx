import React, { useState, useEffect, useRef, useContext } from 'react';
import { View, Text, Animated, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import SelectChallenge from './challenges/SelectChallenge';
import SelectFillChallenge from './challenges/SelectFillChallenge';
import MatchChallenge from './challenges/MatchChallenge';
import OrderChallenge from './challenges/OrderChallenge';
import DragAndDropMultiple from './challenges/DragAndDropMultiple';
import DragDropScreen from './challenges/DragGame';
import LessonHeader from './LessonHeader';
import LessonFooter from './LessonFooter';
import { useSoundEffect } from '~/lib/useSoundEffects';
import { upsertChallengeProgress } from '~/actions/upsertChallengeProgress';
import { useHeartsModal, useChallengeModal } from '~/store/store';
import { reduceHearts } from '~/actions/user-progress';
import speak from '../utils/speak';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MainContext } from '~/providers/MainContextProvider';
import ChallengeModal from '../dialogs/ChallengeModal';
import Ionicons from '@expo/vector-icons/Ionicons';
import CorrectLottie from '@/components/common/anim/CorrectLottie';

type Props = {
  initialLessonId: number;
  initialLessonChallenges: any[];
  initialHearts: number;
  initialPercentage?: number;
  userProgress: any;
  refetch: () => void;
  setRefresh: (b: boolean) => void;
};

const PERFECT_LESSONS_KEY = 'daily_perfect_lessons';
const DATE_KEY = 'last_points_date';

const Quiz: React.FC<Props> = ({
  initialLessonId,
  initialLessonChallenges,
  initialHearts,
  initialPercentage = 0,
  refetch,
  setRefresh,
}) => {
  const [hearts, setHearts] = useState(initialHearts);
  const [percentage, setPercentage] = useState(initialPercentage);
  const bounceAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const [feedback, setFeedback] = useState<string | null>(null);
  const [challenges] = useState([...initialLessonChallenges]);
  const [startingHearts] = useState(initialHearts);
  const { open: openHeartsModal } = useHeartsModal();
  const { open: openChallengeModal } = useChallengeModal();
  const [currentIndex, setCurrentIndex] = useState(() => {
    const idx = challenges.findIndex(c => !c.completed);
    return idx === -1 ? 0 : idx;
  });
  const challenge = challenges[currentIndex];

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [showAnimation, setShowAnimation] = useState(false);

  const { play: playCorrectSound } = useSoundEffect(require('~/assets/sounds/correct.wav'));
  const { play: playIncorrectSound } = useSoundEffect(require('~/assets/sounds/incorrect.wav'));
  const { play: playCompleteSound } = useSoundEffect(require('~/assets/sounds/correct.wav'));
  const { updateDailyPoints } = useContext(MainContext);

  useEffect(() => {
    const loadDailyPoints = async () => {
      const today = new Date().toDateString();
      const lastDate = await AsyncStorage.getItem(DATE_KEY);

      if (lastDate !== today) {
        await AsyncStorage.multiSet([
          [DATE_KEY, today],
          [PERFECT_LESSONS_KEY, '0'],
        ]);
      }
    };

    loadDailyPoints();
  }, []);

  useEffect(() => {
    return () => {
      setRefresh(true);
    };
  }, []);

  const handleAnswer = async (isCorrect: boolean, _id: number) => {
    if (hearts <= 0) {
      openHeartsModal();
      return;
    }

    setFeedback(isCorrect ? 'Correct!' : 'Try again!');
    if (isCorrect) {
      await playCorrectSound();
      await speak('صَحيحْ');
    } else {
      await playIncorrectSound();
    }

    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.delay(600),
      Animated.timing(fadeAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start();

    if (isCorrect) {
      const isLast = currentIndex === challenges.length - 1;
      upsertChallengeProgress(challenge.id, refetch, isLast)
        .then(async response => {
          if (response?.error === 'hearts') {
            openHeartsModal();
            return;
          }
          setPercentage(prev => prev + 100 / challenges.length);
          await updateDailyPoints(10);
        })
        .catch(console.error);
    } else {
      reduceHearts(challenge.id).then(response => {
        if (response?.error === 'hearts') {
          openHeartsModal();
        } else if (response?.error !== 'practice') {
          setHearts(prev => Math.max(prev - 1, 0));
        }
      });
    }
  };

  const handleLessonComplete = async () => {
    setShowAnimation(true);
    if (hearts === startingHearts) {
      const today = new Date().toDateString();
      const lastDate = await AsyncStorage.getItem(DATE_KEY);

      if (lastDate === today) {
        const perfectLessons = Number((await AsyncStorage.getItem(PERFECT_LESSONS_KEY)) || '0');
        await AsyncStorage.setItem(PERFECT_LESSONS_KEY, (perfectLessons + 1).toString());
        await updateDailyPoints(20);
      }
    }

    await playCompleteSound();
    await refetch();

    setShowAnimation(false);
    router.replace('/learn');
  };

  const renderCurrent = () => {
    if (!challenge) return null;
    const props = { challenge, onAnswer: handleAnswer, checkBtnDisplay: !feedback, speak };

    switch (challenge.type) {
      case 'SELECT':
        return <SelectChallenge {...props} />;
      case 'SELECT_FILL':
        return <SelectFillChallenge {...props} />;
      case 'MATCH':
        return <MatchChallenge {...props} />;
      case 'ORDER':
        return <OrderChallenge {...props} />;
      case 'DRAG_DROP_MULTIPLE':
        return <DragAndDropMultiple {...props} />;
      case 'DRAG_GAME':
        return <DragDropScreen {...props} />;
      default:
        return <Text style={{ color: 'red', textAlign: 'center' }}>Unsupported</Text>;
    }
  };

  const footerStatus = feedback === 'Correct!' ? 'correct' : 'wrong';
  const onFooterPress = async () => {
    if (feedback === 'Correct!') {
      if (currentIndex < challenges.length - 1) {
        setCurrentIndex(i => i + 1);
      } else {
        await handleLessonComplete();
      }
    }
    setFeedback(null);
  };

  return (
    <>
      <LessonHeader
        percentage={percentage}
        hearts={hearts}
        hasActiveSubscription={false}
        refetch={refetch}
      />
      <Animated.View
        style={{
          transform: [
            {
              translateY: bounceAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0, -10],
              }),
            },
          ],
        }}
      >
        <TouchableOpacity
          onPress={() => openChallengeModal()}
          style={{
            borderWidth: 1,
            borderColor: '#e5e7eb',
            marginHorizontal: 'auto',
            borderRadius: 9999,
            padding: 8,
            backgroundColor: '#334155',
          }}
        >
          <Ionicons name="bulb" size={34} color="yellow" />
        </TouchableOpacity>
      </Animated.View>
      <ChallengeModal challengeType={challenge?.type} />
      <View style={{ flex: 1, backgroundColor: 'white' }}>
        <View style={{ flex: 1, paddingHorizontal: 16, paddingBottom: 15 }}>{renderCurrent()}</View>

        {!!feedback && (
          <Animated.View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: feedback === 'Correct!' ? 'rgba(34,197,94,0.9)' : 'rgba(239,68,68,0.9)',
              opacity: fadeAnim,
              zIndex: 1000,
            }}
          >
            <Text style={{ fontSize: 32, fontWeight: 'bold', color: 'white', marginBottom: 8 }}>
              {feedback === 'Correct!' ? 'صحيح' : 'خطأ'}
            </Text>
            {feedback === 'Try again!' && hearts <= 0 && (
              <Text style={{ fontSize: 20, color: 'white' }}>Out of hearts!</Text>
            )}
          </Animated.View>
        )}

        {!!feedback && (
          <LessonFooter
            status={footerStatus}
            disabled={false}
            onCheck={onFooterPress}
            lessonId={initialLessonId}
            hearts={hearts}
            speak={speak}
          />
        )}
        {showAnimation && <CorrectLottie />}
      </View>
    </>
  );
};

export default Quiz;
