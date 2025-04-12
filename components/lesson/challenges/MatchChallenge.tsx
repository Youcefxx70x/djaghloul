import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { Button } from '~/components/ui/button';

type Props = {
  challenge: {
    id: number;
    question: string;
    challengeOptions: { id: number; text: string }[];
  };
  onAnswer: (isCorrect: boolean, challengeId: number) => void;
};

const MatchChallenge = ({ challenge, onAnswer }: Props) => {
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [pairs, setPairs] = useState<Record<number, number>>({});

  const leftItems = challenge.challengeOptions.filter((_, i) => i % 2 === 0);
  const rightItems = challenge.challengeOptions.filter((_, i) => i % 2 !== 0);

  const handleLeftSelect = (id: number) => {
    if (pairs[id]) {
      const newPairs = { ...pairs };
      delete newPairs[id];
      setPairs(newPairs);
      setSelectedLeft(null);
      return;
    }
    setSelectedLeft(id);
  };

  const handleRightSelect = (id: number) => {
    if (selectedLeft === null || Object.values(pairs).includes(id)) return;
    const newPairs = { ...pairs, [selectedLeft]: id };
    setPairs(newPairs);
    setSelectedLeft(null);
    if (Object.keys(newPairs).length === leftItems.length) {
      const isCorrect = leftItems.every((left, i) => newPairs[left.id] === rightItems[i].id);
      onAnswer(isCorrect, challenge.id);
    }
  };

  return (
    <View className="flex-1 p-6 bg-blue-50 rounded-xl">
      <Text className="text-3xl font-bold text-blue-800 mb-8 text-center">
        {challenge.question}
      </Text>
      <View className="flex-row justify-between space-x-4">
        <View className="flex-1 space-y-4">
          {leftItems.map(item => (
            <Button
              key={item.id}
              variant={selectedLeft === item.id ? "primary" : pairs[item.id] ? "secondary" : "default"}
              size="lg"
              onPress={() => handleLeftSelect(item.id)}
              className="w-full shadow-md"
            >
              {item.text} {pairs[item.id] && `→ ${rightItems.find(r => r.id === pairs[item.id])?.text}`}
            </Button>
          ))}
        </View>
        <View className="flex-1 space-y-4">
          {rightItems.map(item => (
            <Button
              key={item.id}
              variant={Object.values(pairs).includes(item.id) ? "secondary" : "default"}
              size="lg"
              onPress={() => handleRightSelect(item.id)}
              className="w-full shadow-md"
              disabled={selectedLeft === null || Object.values(pairs).includes(item.id)}
            >
              {item.text}
            </Button>
          ))}
        </View>
      </View>
      <View className="mt-6">
        <Text className="text-lg text-gray-600 text-center">
          {selectedLeft !== null
            ? "Now select a match from the right column"
            : "Tap an item on the left to match"}
        </Text>
      </View>
    </View>
  );
};

export default MatchChallenge;