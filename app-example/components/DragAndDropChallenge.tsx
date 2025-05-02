import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Animated, PanResponder, Alert } from 'react-native';
import { Button } from '~/components/ui/button';

type Option = {
  id: number;
  text: string;
};

type ChallengeType = {
  id: number;
  question: string;
  challengeOptions: Option[];
  challengeData: any;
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
  const [droppedItems, setDroppedItems] = useState<DraggableItemType[]>([]);
  const [draggables, setDraggables] = useState<DraggableItemType[]>(
    challenge.challengeData.options.map((option: any, index: number) => ({
      id: index,
      value: option.text,
      position: new Animated.ValueXY({ x: index, y: 0 }),
      active: true,
    }))
  );
  const [locked, setLocked] = useState(false);

  const checkAnswer = () => {
    const sum = droppedItems.reduce((sum: number, item: any) => sum + Number(item.value), 0);
    const correct = sum === challenge.challengeData.correctAnswer;
    onAnswer(correct, challenge.id);
  };

  useEffect(() => {
    if (droppedItems.length > 0) {
      console.log("DROPPED ITEMS", droppedItems);
      console.log(droppedItems[0].position);
    }
  }, [droppedItems]);

  const measureDropZone = () => {
    if (dropZoneRef.current) {
      dropZoneRef.current.measureInWindow((x, y, width, height) => {
        console.log('Drop zone measured:', { x, y, width, height });
        setDropZone({ x, y, width, height });
      });
    }
  };

  const isInDropZone = (x: number, y: number) => {
    const tolerance = 0;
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
    if (!finalCorrect) {
      setLocked(false);
    }
  };

  const resetDraggables = () => {
    setDraggables(prev =>
      prev.map((d, idx) => {
        d.position.setValue({ x: idx, y: 0 });
        return { ...d, active: true };
      })
    );
    setLocked(false);
    setDroppedItems([]);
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
            if (!droppedItems.includes(item)) {
              const dropX = dropZone.x + dropZone.width / 2 - 40; // 40 = half of draggable width (adjust if needed)
              const dropY = dropZone.y + dropZone.height / 2 - 95;
              setDroppedItems([...droppedItems, item]);

              setDraggables(prev =>
                prev.map((d, idx) => {
                  if (d === item) {
                    d.position.setValue({ x: idx, y: -dropY });
                    console.log(d.position.y);
                  }
                  return { ...d, active: true };
                })
              );
            }
          } else {
            Alert.alert("should be executing");
            setDroppedItems(prev => prev.filter((it: any) => it.id !== item.id));
            setDraggables(prev =>
              prev.map((d, idx) => {
                if (d.id === item.id) {
                  d.position.setValue({ x: idx, y: 0 });
                  console.log(d.position.y);
                }
                return { ...d, active: true };
              }))
          }
        },
        onPanResponderTerminationRequest: () => true,
        onPanResponderTerminate: () => {},
      })
    ).current;

    console.log(draggables);

    return (
      <Animated.View
        {...panResponder.panHandlers}
        className="w-20 h-20 rounded-full bg-slate-300 justify-center items-center mr-3 shadow-lg border-[5px] border-slate-400"
        style={{ transform: pan.getTranslateTransform() }}
      >
        <View className="items_center">
          <Text className="text-slate-500 text-2xl font-lalezar">{item.value}</Text>
          <Text className="text-slate-500 text-2xl font-lalezar -mt-3 text-center">DA</Text>
        </View>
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
        className="h-[20rem] bg-yellow-100 rounded-2xl justify-center items-center mb-8 border-2 border-yellow-400 shadow-md"
        onLayout={measureDropZone}
      >
        <Text className="text-xl text-yellow-700 font-semibold">Drop Here</Text>
      </View>
      <View className="flex-row flex-wrap justify-center mb-8">
        {draggables.map(item => item.active && <DraggableItem key={item.id} item={item} />)}
      </View>
      <View className="flex-row justify-between mt-6">
        <Button variant="danger" size="lg" onPress={resetDraggables} className="w-44">
          Reset
        </Button>
        <Button variant="secondary" size="lg" onPress={checkAnswer} className="w-44">
          Check
        </Button>
      </View>
    </View>
  );
};

export default DragDropChallenge;
