// Quiz.tsx
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { Audio } from 'expo-av';
import { router } from 'expo-router';
import SelectChallenge from './challenges/SelectChallenge';
import SelectFillChallenge from './challenges/SelectFillChallenge';
import MatchChallenge from './challenges/MatchChallenge';
import DragDropChallenge from './challenges/DragAndDropChallenge';
import OrderChallenge from './challenges/OrderChallenge';

type Props = {
  initialLessonId: number;
  initialLessonChallenges: any[];
  initialHearts: number;
  initialPercentage?: number;
  userProgress: any;
};

const Quiz = ({
  initialLessonId,
  initialLessonChallenges,
  initialHearts,
  initialPercentage = 0,
  userProgress,
}: Props) => {
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  const [hearts, setHearts] = useState(initialHearts);
  const [percentage, setPercentage] = useState(initialPercentage);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [challenges, setChallenges] = useState([...initialLessonChallenges]);

  // Animation refs
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(initialPercentage)).current;

  // Sound refs managed by useRef to avoid stale state issues
  const correctSoundRef = useRef<Audio.Sound>();
  const incorrectSoundRef = useRef<Audio.Sound>();
  const completeSoundRef = useRef<Audio.Sound>();

  // Load sounds on mount
  useEffect(() => {
    const loadSounds = async () => {
      try {
        const { sound: correct } = await Audio.Sound.createAsync(
          require('~/assets/sounds/correct.wav')
        );
        correctSoundRef.current = correct;
        const { sound: incorrect } = await Audio.Sound.createAsync(
          require('~/assets/sounds/incorrect.wav')
        );
        incorrectSoundRef.current = incorrect;
        const { sound: complete } = await Audio.Sound.createAsync(
          require('~/assets/sounds/correct.wav')
        );
        completeSoundRef.current = complete;
      } catch (error) {
        console.error("Failed to load sounds:", error);
      }
    };

    loadSounds();
    // Cleanup sounds on unmount
    return () => {
      correctSoundRef.current?.unloadAsync();
      incorrectSoundRef.current?.unloadAsync();
      completeSoundRef.current?.unloadAsync();
    };
  }, []);

  const totalChallenges = challenges.length;
  const currentChallenge = challenges[currentChallengeIndex];

  // Update percentage progress whenever challenges change
  useEffect(() => {
    const completedChallenges = challenges.filter(ch => ch.completed).length;
    const newPercentage = (completedChallenges / totalChallenges) * 100;
    Animated.timing(progressAnim, {
      toValue: newPercentage,
      duration: 600,
      useNativeDriver: false,
    }).start();
    setPercentage(newPercentage);
  }, [challenges]);

  const handleAnswer = async (isCorrect: boolean, challengeId: number) => {
    if (isCorrect) {
      setFeedback('Correct!');
      try {
        await correctSoundRef.current?.replayAsync();
      } catch (error) {
        console.error("Error playing correct sound:", error);
      }

      // Mark challenge as completed
      setChallenges(prev =>
        prev.map(ch => (ch.id === challengeId ? { ...ch, completed: true } : ch))
      );

      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.delay(600),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        })
      ]).start(() => {
        if (currentChallengeIndex < totalChallenges - 1) {
          setCurrentChallengeIndex(currentChallengeIndex + 1);
          setFeedback(null);
        } else {
          setFeedback('Lesson Complete!');
          try {
            completeSoundRef.current?.replayAsync();
          } catch (error) {
            console.error("Error playing complete sound:", error);
          }
          setTimeout(() => {
            router.push('/learn');
          }, 1000);
        }
      });
    } else {
      setFeedback('Try again!');
      try {
        await incorrectSoundRef.current?.replayAsync();
      } catch (error) {
        console.error("Error playing incorrect sound:", error);
      }
      setHearts(prev => Math.max(0, prev - 1));

      // Show brief feedback animation
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.delay(800),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        })
      ]).start();

      // If no hearts remain, redirect after delay
      if (hearts <= 1) {
        setTimeout(() => {
          router.push('/learn');
        }, 1000);
      }
    }
  };

  const renderChallenge = () => {
    if (!currentChallenge) return null;
    switch (currentChallenge.type) {
      case 'SELECT':
        return <SelectChallenge challenge={currentChallenge} onAnswer={handleAnswer} />;
      case 'SELECT_FILL':
        return <SelectFillChallenge challenge={currentChallenge} onAnswer={handleAnswer} />;
      case 'MATCH':
        return <MatchChallenge challenge={currentChallenge} onAnswer={handleAnswer} />;
      case 'DRAG_DROP':
        return <DragDropChallenge challenge={currentChallenge} onAnswer={handleAnswer} />;
      case 'ORDER':
        return <OrderChallenge challenge={currentChallenge} onAnswer={handleAnswer} />;
      default:
        return <Text className="text-red-500 text-center">Unsupported challenge type</Text>;
    }
  };

  return (
    <View className="flex-1 bg-blue-50">
      {/* Header with hearts and progress bar */}
      <View className="pt-4 px-4 pb-2 bg-white shadow-md">
        <View className="flex-row justify-between items-center mb-2">
          <View className="flex-row">
            {Array.from({ length: 5 }).map((_, i) => (
              <Text key={i} className="text-2xl mx-1">
                {i < hearts ? '❤️' : '🖤'}
              </Text>
            ))}
          </View>
          <Text className="text-lg font-bold text-blue-900">{Math.round(percentage)}%</Text>
        </View>
        <View className="bg-gray-200 rounded-full h-3 w-full overflow-hidden">
          <Animated.View
            className="bg-green-500 h-3 rounded-full"
            style={{ width: progressAnim.interpolate({
              inputRange: [0, 100],
              outputRange: ['0%', '100%']
            }) }}
          />
        </View>
      </View>
      
      {/* Challenge Content */}
      <View className="flex-1 p-4">
        {renderChallenge()}
      </View>
      
      {/* Feedback Overlay */}
      {feedback && (
        <Animated.View 
          style={[
            StyleSheet.absoluteFillObject,
            { opacity: fadeAnim },
            { backgroundColor: feedback === 'Correct!' ? 'rgba(34,197,94,0.9)' : 
                              feedback === 'Lesson Complete!' ? 'rgba(59,130,246,0.9)' : 
                              'rgba(239,68,68,0.9)' }
          ]}
          className="items-center justify-center"
        >
          <Text className="text-4xl font-bold text-white mb-2">
            {feedback}
          </Text>
          {feedback === 'Try again!' && hearts <= 1 && (
            <Text className="text-white text-xl">Out of hearts!</Text>
          )}
        </Animated.View>
      )}
    </View>
  );
};

export default Quiz;
