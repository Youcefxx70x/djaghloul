import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Pressable, Animated, PanResponder, LayoutChangeEvent, Image } from 'react-native';
import Loading from '~/components/common/anim/Loading';
import { Button } from '~/components/ui/button';
import { hp } from '~/lib/helpers/common';

interface ChallengeData {
  dropZones: { position: number }[];
  options: { value: number }[];
  correct: any[];
}

interface Challenge {
  id: number;
  type: string;
  image_src: string;
  question: string;
  completed: boolean;
  explanation?: string;
  challenge_data: ChallengeData;
}

interface DragAndDropMultipleProps {
  challenge: Challenge;
  onAnswer: (isCorrect: boolean, challengeId: number) => void;
}

type Draggable = {
  id: number;
  value: number;
  position: Animated.ValueXY;
  panResponder: ReturnType<typeof PanResponder.create>;
};

const DragAndDropMultiple = ({ challenge, onAnswer }: DragAndDropMultipleProps) => {
  const zones = [...challenge.challenge_data.dropZones];
  const quest_arr = challenge.question.split('_');

  const [dropValues, setDropValues] = useState<{ [key: number]: number | null }>({});
  const originalOptions = [...challenge.challenge_data.options];
  const [options, setOptions] = useState<{ value: number }[]>(originalOptions);
  const [isReady, setIsReady] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const zoneRefs = useRef<{ [key: number]: { x: number; y: number; width: number; height: number } }>({});
  const viewRefs = useRef<{ [key: number]: View | null }>({});

  useEffect(() => {
    setOptions([...challenge.challenge_data.options]);
  }, [challenge]);

  const createDraggables = (): Draggable[] => {
    return options.map((opt, index) => {
      const position = new Animated.ValueXY({ x: 0, y: 0 });
      let hasMoved = false;
      const moveThreshold = 5;

      const panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => isReady,
        onMoveShouldSetPanResponder: () => isReady,
        onPanResponderGrant: () => {
          hasMoved = false;
          setIsDragging(true);
          position.setOffset({
            x: (position.x as any)._value,
            y: (position.y as any)._value,
          });
          position.setValue({ x: 0, y: 0 });
        },
        onPanResponderMove: Animated.event(
          [null, { dx: position.x, dy: position.y }],
          { useNativeDriver: false }
        ),
        onPanResponderRelease: (_, gesture) => {
          setIsDragging(false);
          position.flattenOffset();

          if (!hasMoved && Math.abs(gesture.dx) < moveThreshold && Math.abs(gesture.dy) < moveThreshold) {
            const success = handleTap(opt.value);
            if (success) {
              setOptions(prev => prev.filter(item => item.value !== opt.value));
            }
            Animated.spring(position, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
            return;
          }

          let dropped = false;
          Object.keys(zoneRefs.current).forEach(zoneKey => {
            const zone = zoneRefs.current[Number(zoneKey)];
            const forgive_space = 10;
            if (
              zone &&
              gesture.moveX >= zone.x - forgive_space &&
              gesture.moveX <= zone.x + zone.width + forgive_space &&
              gesture.moveY >= zone.y - forgive_space &&
              gesture.moveY <= zone.y + zone.height + forgive_space &&
              !dropValues[Number(zoneKey)]
            ) {
              setDropValues(prev => ({ ...prev, [zoneKey]: opt.value }));
              setOptions(prev => prev.filter(item => item.value !== opt.value));
              dropped = true;
            }
          });

          if (!dropped) {
            Animated.spring(position, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
          }
        },
        onPanResponderTerminate: () => {
          setIsDragging(false);
          Animated.spring(position, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
        },
      });

      return { id: index, value: opt.value, position, panResponder };
    });
  };

  const [draggables, setDraggables] = useState<Draggable[]>([]);

  useEffect(() => {
    if (isReady) {
      setDraggables(createDraggables());
    }
  }, [options, isReady]);

  useEffect(() => {
    const initial: { [key: number]: null } = {};
    zones.forEach(z => (initial[z.position] = null));
    setDropValues(initial);
  }, [challenge]);

  const handleTap = (value: number): boolean => {
    const emptyZone = Object.keys(dropValues).find(key => !dropValues[Number(key)]);
    if (emptyZone) {
      setDropValues(prev => ({ ...prev, [emptyZone]: value }));
      return true;
    }
    return false;
  };

  const checkAnswer = () => {
    const correct = challenge.challenge_data.correct;
    const isCorrect = Array.isArray(correct[0])
      ? correct.some((corr: any[]) =>
          corr.every(entry => dropValues[entry.zone] === entry.value)
        )
      : correct.every((entry: any) => dropValues[entry.zone] === entry.value);
    onAnswer(isCorrect, challenge.id);
  };

  const handleZoneLayout = (position: number, _event: LayoutChangeEvent) => {
    const view = viewRefs.current[position];
    if (view) {
      view.measure((_x, _y, width, height, pageX, pageY) => {
        zoneRefs.current[position] = { x: pageX, y: pageY, width, height };
        if (Object.keys(zoneRefs.current).length === zones.length) {
          setIsReady(true);
        }
      });
    }
  };

  const display_arr: (string | { position: number })[] = [];
  const zoneCopy = [...challenge.challenge_data.dropZones];
  quest_arr.forEach((part, index) => {
    display_arr.push(part);
    if (index < quest_arr.length - 1) {
      const zone = zoneCopy.shift();
      if (zone) display_arr.push(zone);
    }
  });

  return (
    <View className="flex-1 items-center justify-around">
      {challenge.image_src ? (
        <Image
          source={{ uri: challenge.image_src }}
          style={{
            width: hp(30),
            height: hp(30),
            borderRadius: 16,
            borderWidth: 3,
            borderColor: 'black',
            shadowColor: '#FFFFFF',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
          }}
          resizeMode="contain"
        />
      ) : (
        <Loading />
      )}

      {challenge.explanation && (
        <Text className="font-lalezar text-2xl text-slate-700 bg-gold-400">
          {challenge.explanation}
        </Text>
      )}

      <View className="flex-row-reverse w-full justify-center flex-wrap border-4 rounded-xl border-slate-300 items-center bg-yellow-100 rtl">
        {display_arr.map((item, index) =>
          typeof item === 'object' ? (
            <View
              key={`zone-${item.position}`}
              ref={node => (viewRefs.current[item.position] = node)}
              onLayout={event => handleZoneLayout(item.position, event)}
              className="w-[25%] h-14 border-2 border-dashed border-gray-400 rounded-md items-center justify-center mb-5 bg-white"
            >
              {dropValues[item.position] && (
                <Pressable
                  className="w-full h-full items-center justify-center"
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  onPress={() => {
                    const value = dropValues[item.position];
                    setDropValues(prev => ({ ...prev, [item.position]: null }));
                    setOptions(prev => [
                      ...prev,
                      originalOptions.find(opt => opt.value === value)!,
                    ]);
                  }}
                >
                  <Text className="text-md font-outfit_sb text-green-500 text-center">
                    {dropValues[item.position]}
                  </Text>
                </Pressable>
              )}
            </View>
          ) : (
            <Text
              key={`text-${index}`}
              className="text-xl mx-2 mb-2 font-outfit_sb text-slate-600 text-right"
            >
              {item}
            </Text>
          )
        )}
      </View>

      <View className="flex-row flex-wrap justify-around w-full">
        {draggables.map(draggable => (
          <Animated.View
            key={`draggable-${draggable.id}`}
            style={{
              transform: draggable.position.getTranslateTransform(),
              zIndex: isDragging ? 500 : 1,
            }}
            {...draggable.panResponder.panHandlers}
          >
            <Pressable
              className="text-3xl border-4 border-slate-500 bg-yellow-400 p-3 rounded-md m-1 animate-bounce"
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              onPress={() => {
                const success = handleTap(draggable.value);
                if (success) {
                  setOptions(prev => prev.filter(item => item.value !== draggable.value));
                }
              }}
            >
              <Text className="font-outfit_sb text-white text-3xl px-2">
                {draggable.value}
              </Text>
            </Pressable>
          </Animated.View>
        ))}
      </View>

      <Button className="w-full h-16 pt-4 items-center" variant="primary" onPress={checkAnswer}>
        <Text className="text-white text-2xl">تحقق</Text>
      </Button>
    </View>
  );
};

export default DragAndDropMultiple;
