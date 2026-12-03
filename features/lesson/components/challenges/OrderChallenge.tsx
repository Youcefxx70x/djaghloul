import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Animated, PanResponder } from 'react-native';
import { Button } from '~/components/ui/button';

type Option = {
  id: number;
  text: string;
  order: number;
};

type Props = {
  challenge: {
    id: number;
    question: string;
    challengeOptions: Option[];
  };
  onAnswer: (isCorrect: boolean, challengeId: number) => void;
};

const ITEM_HEIGHT = 60;

const OrderChallenge = ({ challenge, onAnswer }: Props) => {
  const [items, setItems] = useState<Option[]>(
    [...challenge.challengeOptions].sort(() => Math.random() - 0.5)
  );

  const moveItem = (dragIndex: number, hoverIndex: number) => {
    const newItems = [...items];
    const [removed] = newItems.splice(dragIndex, 1);
    newItems.splice(hoverIndex, 0, removed);
    setItems(newItems);
  };

  const DraggableItem = ({ item, index }: { item: Option; index: number }) => {
    const pan = useRef(new Animated.ValueXY()).current;
    const panYValue = useRef(0);

    useEffect(() => {
      const listenerId = pan.y.addListener(({ value }) => {
        panYValue.current = value;
      });
      return () => {
        pan.y.removeListener(listenerId);
      };
    }, [pan]);

    const panResponder = useRef(
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {
          pan.setOffset({ x: 0, y: panYValue.current });
          pan.setValue({ x: 0, y: 0 });
        },
        onPanResponderMove: Animated.event([null, { dy: pan.y }], { useNativeDriver: false }),
        onPanResponderRelease: (_e, gesture) => {
          pan.flattenOffset();
          let newIndex = index + Math.round(gesture.dy / ITEM_HEIGHT);
          if (newIndex < 0) newIndex = 0;
          if (newIndex >= items.length) newIndex = items.length - 1;
          moveItem(index, newIndex);
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: false,
          }).start();
        },
      })
    ).current;

    return (
      <Animated.View
        {...panResponder.panHandlers}
        style={{ transform: pan.getTranslateTransform() }}
        className="h-16 w-[50%] bg-white my-2 p-3 border-2 border-blue-200 rounded-lg shadow-md justify-center"
      >
        <Text className="text-3xl font-outfit_sb text-blue-800 text-center">{item.text}</Text>
      </Animated.View>
    );
  };

  const checkOrder = () => {
    const sorted = [...challenge.challengeOptions].sort((a, b) => a.order - b.order);
    const isCorrect = items.every((item, index) => item.id === sorted[index].id);
    onAnswer(isCorrect, challenge.id);
  };

  return (
    <View className="flex-1 p-6 bg-white">
      <View>
        <Text className="text-3xl font-lalezar text-[#626262] mb-8 text-center">
          {challenge.question}
        </Text>
      </View>
      <View className="flex-1 items-center">
        {items.map((item, index) => (
          <DraggableItem key={item.id} item={item} index={index} />
        ))}
      </View>
      <Button variant="primary" size="lg" onPress={checkOrder} className="w-full shadow-md mt-4">
        Check Order
      </Button>
    </View>
  );
};

export default OrderChallenge;
