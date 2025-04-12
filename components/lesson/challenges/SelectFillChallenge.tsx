import React from 'react';
import { View, Text } from 'react-native';
import { Button } from '~/components/ui/button';

type Props = {
  challenge: {
    id: number;
    question: string;
    challengeData?: { blankPosition: string };
    challengeOptions: { id: number; text: string; correct: boolean }[];
  };
  onAnswer: (isCorrect: boolean, challengeId: number) => void;
};

const SelectFillChallenge = ({ challenge, onAnswer }: Props) => {
  const blankPosition = challenge.challengeData?.blankPosition || 'middle';
  const [beforeBlank, afterBlank] = challenge.question.split('_');

  return (
    <View className="flex-1 items-center justify-center p-6 bg-blue-50 rounded-xl">
      <View className="flex-row items-center justify-center mb-8">
        <Text className="text-3xl font-bold text-blue-800">{beforeBlank}</Text>
        <View className="w-20 h-14 mx-3 bg-yellow-100 border-2 border-yellow-400 rounded-lg shadow-sm flex items-center justify-center">
          <Text className="text-2xl font-bold text-yellow-600">?</Text>
        </View>
        <Text className="text-3xl font-bold text-blue-800">{afterBlank}</Text>
      </View>
      <View className="w-full space-y-5">
        {challenge.challengeOptions.map(option => (
          <Button
            key={option.id}
            variant="primary"
            size="lg"
            onPress={() => onAnswer(option.correct, challenge.id)}
            className="w-full shadow-md"
          >
            {option.text}
          </Button>
        ))}
      </View>
    </View>
  );
};

export default SelectFillChallenge;