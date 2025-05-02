import React, { useEffect, useState } from 'react';
import { View, Text, Alert } from 'react-native';
import { Button } from '~/components/ui/button';

type Challenge = {
  id: number;
  question: string;
  challengeData: {
    left: { value: string }[];
    right: { value: string }[];
    // Correct matching: which left value goes with which right value.
    pairs: { left: string; right: string }[];
  };
};

type Props = {
  challenge: Challenge;
  onAnswer: (isCorrect: boolean, challengeId: number) => void;
};

const MatchChallenge = ({ challenge, onAnswer }: Props) => {
  // Which left item is currently selected (or none)
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  // Store the pairs, mapping a left index to a right index
  const [pairs, setPairs] = useState<Record<number, number>>({});

  // Get our left and right arrays directly from challenge data.
  const leftItems = challenge.challengeData.left;
  const rightItems = challenge.challengeData.right;
  useEffect(()=>{
    console.log(challenge)
  },[])
  // This helper checks if a pairing is correct.
  const isCorrectPair = (leftIndex: number): boolean => {
    Alert.alert("trigerred")
    const leftValue = leftItems[leftIndex].value;
    console.log('pairs',pairs)
    console.log(leftValue)
    const rightIndex = pairs[leftIndex];
    if (rightIndex === undefined) return false;
    const rightValue = rightItems[rightIndex].value;
    console.log("value",rightValue)
    // Look for the correct pair in our challenge data.
    const correctPair = challenge.challengeData.pairs.find(p => p.left === leftValue);
    console.log("correct pair",correctPair)
    
    return correctPair ? correctPair.right === rightValue : false;
  };

  const handleLeftSelect2=(item:{value:string})=>{
    console.log(item)

  }

  // When you press a left button.
  const handleLeftSelect = (index: number) => {
    // If already paired, remove the pairing.
    if (pairs[index] !== undefined) {
      const newPairs = { ...pairs };
      delete newPairs[index];
      setPairs(newPairs);
      setSelectedLeft(null);
    } else {
      // Otherwise, mark this left item as selected.
      setSelectedLeft(index);
    }
  };

  // When you press a right button.
  const handleRightSelect = (index: number) => {
    // Do nothing if no left item is selected or if the right item is already used.
    if (selectedLeft === null || Object.values(pairs).includes(index)) return;
    // Create a pairing: link the selected left with this right item.
    const newPairs = { ...pairs, [selectedLeft]: index };
    setPairs(newPairs);
    setSelectedLeft(null);

    // If every left item is paired, check overall if all are correct.
    if (Object.keys(pairs).length === leftItems.length) {
      const overallCorrect = Object.keys(newPairs).every(key => {
        const leftIndex = parseInt(key);
        return isCorrectPair(leftIndex);
      });
      Alert.alert("overall correct",String(overallCorrect))
      //onAnswer(overallCorrect, challenge.id);
    }
  };

  return (
    <View className="flex-1 p-6 bg-blue-50 rounded-xl">
      {/* Show the challenge question */}
      <Text className="text-3xl font-bold text-blue-800 mb-8 text-center">
        {challenge.question}
      </Text>
      <View className="flex-row justify-between space-x-4">
        {/* Left Column */}
        <View className="flex-1 space-y-4">
          {leftItems.map((item, index) => {
            // Determine button color:
            let variant = 'default';
            if (selectedLeft === index) {
              variant = 'primary';
            } else if (pairs[index] !== undefined) {
              variant = isCorrectPair(index) ? 'success' : 'danger';
            }
            return (
              <Button
                key={index}
                variant={variant}
                size="lg"
                onPress={() => handleLeftSelect2(item,item.value)}
                className="w-full shadow-md"
              >
                {item.value}
                {pairs[index] !== undefined && ` → ${rightItems[pairs[index]].value}`}
              </Button>
            );
          })}
        </View>
        {/* Right Column */}
        <View className="flex-1 space-y-4">
          {rightItems.map((item, index) => (
            <Button
              key={index}
              variant={Object.values(pairs).includes(index) ? 'secondary' : 'default'}
              size="lg"
              onPress={() => handleRightSelect(index)}
              className="w-full shadow-md"
              disabled={selectedLeft === null || Object.values(pairs).includes(index)}
            >
              {item.value}
            </Button>
          ))}
        </View>
      </View>
      {/* Instruction text */}
      <View className="mt-6">
        <Text className="text-lg text-gray-600 text-center">
          {selectedLeft !== null
            ? 'Now select a match from the right column'
            : 'Tap an item on the left to match'}
        </Text>
      </View>
    </View>
  );
};

export default MatchChallenge;
