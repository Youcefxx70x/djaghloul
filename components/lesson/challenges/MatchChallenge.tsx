import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import * as Animatable from 'react-native-animatable';

type RawMatchItem = {
  value?: string;
  id?: string;
  image?: any;
};

type MatchItem = {
  value: string;
  image?: any;
};

type MatchPair = {
  left: string;
  right: string;
};

type Props = {
  challenge: {
    id: number;
    question: string;
    completed: boolean;
    challenge_data: {
      left: RawMatchItem[];
      right: RawMatchItem[];
      pairs: MatchPair[];
    };
  };
  onAnswer: (isCorrect: boolean, challengeId: number) => void;
};

const MatchChallenge: React.FC<Props> = ({ challenge, onAnswer }) => {
  console.log(challenge.challenge_data)
  const normalizeItems = (items: RawMatchItem[]): MatchItem[] => {
    return items.map(item => ({
      value: item.value ?? item.id ?? '',
      image: item.image,
    }));
  };

  const normalizedLeft = normalizeItems(challenge.challenge_data.left);
  const normalizedRight = normalizeItems(challenge.challenge_data.right);
  const { pairs } = challenge.challenge_data;

  const [shuffledRight, setShuffledRight] = useState<MatchItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<{ value: string; side: 'left' | 'right' } | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<MatchPair[]>([]);
  const [wrongShake, setWrongShake] = useState<boolean>(false);
  console.log("left",normalizedLeft)

  useEffect(() => {
    setShuffledRight([...normalizedRight].sort(() => Math.random() - 0.5));
    setSelectedItem(null);
    setMatchedPairs([]);
  }, [challenge.id]);

  useEffect(() => {
    if (matchedPairs.length === pairs.length) {
      onAnswer(true, challenge.id);
    }
  }, [matchedPairs]);



  const totalItems = Math.max(normalizedLeft.length, normalizedRight.length);
  const itemSize = totalItems <= 3 ? 120 : totalItems <= 5 ? 85 : 80;

  const handlePress = (value: string, side: 'left' | 'right') => {
    if (!selectedItem) {
      setSelectedItem({ value, side });
    } else if (selectedItem.side === side) {
      setSelectedItem(prev => (prev?.value === value ? null : { value, side }));
    } else {
      const isCorrect = pairs.some(pair =>
        (selectedItem.side === 'left' && pair.left === selectedItem.value && pair.right === value) ||
        (selectedItem.side === 'right' && pair.right === selectedItem.value && pair.left === value)
      );

      if (isCorrect) {
        const newPair = selectedItem.side === 'left'
          ? { left: selectedItem.value, right: value }
          : { left: value, right: selectedItem.value };
        setMatchedPairs(prev => [...prev, newPair]);
      } else {
        setWrongShake(true);
        setTimeout(() => setWrongShake(false), 500);
        onAnswer(false, challenge.id);
      }
      setSelectedItem(null);
    }
  };

  const isMatched = (value: string, side: 'left' | 'right') => {
    return matchedPairs.some(pair => pair[side] === value);
  };

  const renderItem = (item: MatchItem, isLeft: boolean) => {
    const val = item.value;
    const side = isLeft ? 'left' : 'right';
    const matched = isMatched(val, side);
    const selected = selectedItem?.value === val && selectedItem?.side === side;
    const disabled = matched || (selectedItem && selectedItem.side === side);
    const shouldShake = wrongShake && selectedItem?.value === val && selectedItem?.side !== side;

    return (
      <TouchableOpacity
        key={val}
        onPress={() => handlePress(val, side)}
        disabled={matched}
        activeOpacity={0.7}
      >
        <Animatable.View
          style={{
            width: itemSize,
            height: itemSize,
            marginBottom: 12,
            borderRadius: 16,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: matched ? '#d9f99d' : 'white',
            borderWidth: selected ? 4 : 2,
            borderColor: matched ? '#86efac' : selected ? '#38bdf8' : '#d1d5db',
            opacity: disabled && !matched ? 0.6 : 1,
          }}
          animation={
            matched
              ? 'bounceIn'
              : shouldShake
              ? 'shake'
              : selected
              ? 'pulse'
              : undefined
          }
          duration={500}
          useNativeDriver
        >
          {item.image ? (
            <Image
              source={item.image}
              style={{
                width: '80%',
                height: '80%',
                resizeMode: 'contain',
              }}
            />
          ) : (
            <Text style={{
              fontSize: itemSize / 4,
              fontWeight: '700',
              color: selected ? '#38bdf8' : '#374151',
              textAlign: 'center',
            }}>
              {val}
            </Text>
          )}
        </Animatable.View>
      </TouchableOpacity>
    );
  };

  return (
    <View className="flex-1 px-4 items-center justify-around">
      <View>
        <Text className="text-3xl font-bold text-gray-700 text-center mb-2">
          {challenge.question}
        </Text>
      </View>

      <View className="flex-row justify-between px-2 w-full">
        <View className="w-[48%] items-center">
          {normalizedLeft.map(item => renderItem(item, true))}
        </View>
        <View className="w-[48%] items-center">
          {shuffledRight.map(item => renderItem(item, false))}
        </View>
      </View>

      {!(matchedPairs.length === pairs.length) && (
        <Text className="text-center text-gray-400 text-xl font-semibold border px-10 py-6 rounded-xl border-dashed mt-6">
          {selectedItem
            ? `Select match on ${selectedItem.side === 'left' ? 'right' : 'left'} →`
            : 'Tap any item to start matching ↔️'}
        </Text>
      )}
    </View>
  );
};

export default MatchChallenge;
