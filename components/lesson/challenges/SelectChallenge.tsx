import React from 'react';
import { View, Text, Image } from 'react-native';
import { Button } from '~/components/ui/button';

type Props = {
  challenge: {
    id: number;
    question: string;
    imageUrl?: string;
    challengeOptions: { id: number; text: string; correct: boolean }[];
  };
  onAnswer: (isCorrect: boolean, challengeId: number) => void;
};

const SelectChallenge = ({ challenge, onAnswer }: Props) => (
  <View className="flex-1 items-center justify-center p-6 bg-blue-50 rounded-xl">
    {challenge.imageUrl ? (
      <Image
        source={{ uri: challenge.imageUrl }}
        className="w-40 h-40 mb-8 rounded-lg shadow-md"
        resizeMode="contain"
      />
    ) : null}
    <Text className="text-3xl font-bold text-blue-800 mb-8 text-center">
      {challenge.question}
    </Text>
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

export default SelectChallenge;