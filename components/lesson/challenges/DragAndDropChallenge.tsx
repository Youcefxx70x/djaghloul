import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Animated, PanResponder } from 'react-native';
import { Button } from '~/components/ui/button';

type Option = {
  id: number;
  text: string;
};

type ChallengeType = {
  id: number;
  question: string;
  challengeOptions: Option[];
};

type Props = {
  challenge: ChallengeType;
  onAnswer: (isCorrect: boolean, challengeId: number) => void;
};

interface DraggableItemType {
  id: number;
  value: string;
  position: Animated.ValueXY;
  active: boolean;
}

const DragDropChallenge = ({ challenge, onAnswer }: Props) => {
  const dropZoneRef = useRef<View>(null);
  const [dropZone, setDropZone] = useState({ x: 0, y: 0, width: 0, height: 0 });

  const [draggables, setDraggables] = useState<DraggableItemType[]>(
    challenge.challengeOptions.map((option, index) => ({
      id: option.id,
      value: option.text,
      position: new Animated.ValueXY({ x: index * 90, y: 0 }),
      active: true,
    }))
  );
  const [locked, setLocked] = useState(false);

  const measureDropZone = () => {
    if (dropZoneRef.current) {
      dropZoneRef.current.measureInWindow((x, y, width, height) => {
        console.log('Drop zone measured:', { x, y, width, height });
        setDropZone({ x, y, width, height });
      });
    }
  };

  const isInDropZone = (x: number, y: number) => {
    const tolerance = 20;
    const inZone =
      x >= dropZone.x - tolerance &&
      x <= dropZone.x + dropZone.width + tolerance &&
      y >= dropZone.y - tolerance &&
      y <= dropZone.y + dropZone.height + tolerance;
    console.log('Drop detection:', { x, y, dropZone, inZone });
    return inZone;
  };

  const handleAnswer = (selectedValue: string) => {
    setLocked(true);
    const correctAnswer = challenge.challengeOptions[0].text;
    const finalCorrect = selectedValue === correctAnswer;
    console.log('Handle answer:', { selectedValue, correctAnswer, finalCorrect });
    if (finalCorrect) {
      onAnswer(true, challenge.id);
    } else {
      onAnswer(false, challenge.id);
      resetDraggables();
      setLocked(false);
    }
  };

  const resetDraggables = () => {
    setDraggables(prev =>
      prev.map((d, idx) => {
        d.position.setValue({ x: idx * 90, y: 0 });
        return { ...d, active: true };
      })
    );
    setLocked(false);
  };

  const DraggableItem = ({ item }: { item: DraggableItemType }) => {
    const pan = item.position;
    const panResponder = useRef(
      PanResponder.create({
        onStartShouldSetPanResponder: () => !locked && item.active,
        onPanResponderGrant: () => {
          pan.setOffset({ x: (pan.x as any).__getValue(), y: (pan.y as any).__getValue() });
          pan.setValue({ x: 0, y: 0 });
          console.log('Drag started:', item.value);
        },
        onPanResponderMove: (evt, gestureState) => {
          pan.setValue({ x: gestureState.dx, y: gestureState.dy });
        },
        onPanResponderRelease: (evt, gesture) => {
          pan.flattenOffset();
          const { pageX, pageY } = evt.nativeEvent;
          console.log('Drag released:', { pageX, pageY, item: item.value });
          if (isInDropZone(pageX, pageY)) {
            handleAnswer(item.value);
            setDraggables(prev =>
              prev.map(d =>
                d.id === item.id ? { ...d, active: false } : d
              )
            );
          } else {
            Animated.spring(pan, {
              toValue: { x: 0, y: 0 },
              useNativeDriver: false,
              friction: 5,
              tension: 80,
            }).start();
          }
        },
        onPanResponderTerminationRequest: () => true,
        onPanResponderTerminate: () => {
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
        className="w-20 h-20 rounded-full bg-blue-400 justify-center items-center m-3 shadow-lg"
        style={{ transform: pan.getTranslateTransform() }}
      >
        <Text className="text-white text-2xl font-bold">{item.value}</Text>
      </Animated.View>
    );
  };

  return (
    <View className="flex-1 bg-blue-50 p-6 rounded-xl">
      <Text className="text-3xl font-bold text-blue-800 mb-8 text-center">
        {challenge.question}
      </Text>
      <View
        ref={dropZoneRef}
        className="h-24 bg-yellow-100 rounded-2xl justify-center items-center mb-8 border-2 border-yellow-400 shadow-md"
        onLayout={measureDropZone}
      >
        <Text className="text-xl text-yellow-700 font-semibold">Drop Here</Text>
      </View>
      <View className="flex-row flex-wrap justify-center mb-8">
        {draggables.map(
          item => item.active && <DraggableItem key={item.id} item={item} />
        )}
      </View>
      <Button variant="secondary" size="lg" onPress={resetDraggables} className="w-full shadow-md">
        Reset
      </Button>
    </View>
  );
};

export default DragDropChallenge;