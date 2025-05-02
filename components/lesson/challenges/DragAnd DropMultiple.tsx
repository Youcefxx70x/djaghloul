import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Pressable, Animated, PanResponder } from 'react-native';
import { Button } from '~/components/ui/button';

const DragAndDropMultiple = ({ challenge, onAnswer }:{challenge:any,onAnswer:()=>void}) => {
  const zones = [...challenge.challengeData.dropZones];
  const quest_arr = challenge.question.split('_');

  const [dropValues, setDropValues] = useState({});
  const originalOptions = [...challenge.challengeData.options];
  const [options, setOptions] = useState(originalOptions);
  const [isReady, setIsReady] = useState(false);
  const zoneRefs = useRef({});
  const viewRefs = useRef({});
  const [isDragging, setIsDragging] = useState(false);

  const createDraggables = () => {
    return options.map((opt, index) => {
      const position = new Animated.ValueXY({ x: 0, y: 0 });
      let hasMoved = false;
      const moveThreshold = 5;

      const panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => isReady,
        onMoveShouldSetPanResponder: () => isReady,
        onPanResponderGrant: (_, gestureState) => {
          hasMoved = false;
          setIsDragging(true);
          position.setOffset({ x: position.x._value as any, y: position.y._value });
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
              setOptions((prev) => prev.filter((item) => item.value !== opt.value));
            }
            Animated.spring(position, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
            return;
          }

          let dropped = false;
          Object.keys(zoneRefs.current).forEach((zoneKey) => {
            const zone = zoneRefs.current[zoneKey];
            const forgive_space=30
            if (
              zone &&
              gesture.moveX >= (zone.x-forgive_space) &&
              gesture.moveX <= (zone.x + zone.width+forgive_space) &&
              gesture.moveY >= (zone.y - forgive_space) &&
              gesture.moveY <= (zone.y + zone.height + forgive_space)
                &&
              !dropValues[zoneKey]
            ) {
              setDropValues((prev) => ({ ...prev, [zoneKey]: opt.value }));
              setOptions((prev) => prev.filter((item) => item.value !== opt.value));
              dropped = true;
            }
          });

          if (!dropped) {
            Animated.spring(position, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
          }
        },
        onPanResponderTermination: () => {
          setIsDragging(false);
          Animated.spring(position, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
        },
      });

      return { id: index, value: opt.value, position, panResponder };
    });
  };

  const [draggables, setDraggables] = useState([]);

  useEffect(() => {
    if (isReady) {
      setDraggables(createDraggables());
    }
  }, [options, isReady]);

  useEffect(() => {
    const initial = {};
    zones.forEach((z) => (initial[z.position] = null));
    setDropValues(initial);
  }, [challenge]);

  const handleTap = (value) => {
    const emptyZone = Object.keys(dropValues).find((key) => !dropValues[key]);
    if (emptyZone) {
      setDropValues((prev) => ({ ...prev, [emptyZone]: value }));
      return true;
    }
    return false;
  };

  const checkAnswer = () => {
    const correct = challenge.challengeData.correct;
    const isCorrect = Array.isArray(correct[0])
      ? correct.some((corr:any) =>
          corr.every((entry) => dropValues[entry.zone] === entry.value)
        )
      : correct.every((entry) => dropValues[entry.zone] === entry.value);
    onAnswer(isCorrect, challenge.id);
  };

  const handleZoneLayout = (position, event) => {
    const view = viewRefs.current[position];
    if (view) {
      view.measure((x, y, width, height, pageX, pageY) => {
        zoneRefs.current[position] = { x: pageX, y: pageY, width, height };
        if (Object.keys(zoneRefs.current).length === zones.length) {
          setIsReady(true);
        }
      });
    }
  };

  let display_arr = [];
  const zoneCopy = [...challenge.challengeData.dropZones];
  quest_arr.forEach((part, index) => {
    display_arr.push(part);
    if (index < quest_arr.length - 1) {
      display_arr.push(zoneCopy.shift());
    }
  });

  return (
    <View className="flex-1 items-center justify-around p-4">
      <Text className="text-3xl font-outfit_sb text-slate-600  ">Drag & Drop Challenge</Text>

      <View className="flex-row w-full justify-center flex-wrap mb-6 border-4 py-8 rounded-md border-slate-300 items-center">
        {display_arr.map((item, index) =>
          typeof item === 'object' ? (
            <View
              key={`zone-${item.position}`}
              ref={(node) => {
                viewRefs.current[item.position] = node;
              }}
              onLayout={(event) => handleZoneLayout(item.position, event)}
              className="w-12 h-14 border-2 border-dashed border-gray-400 rounded-md items-center justify-center mx-1"
            >
              {dropValues[item.position] && (
                <Pressable
                  className="w-full h-full items-center justify-center"
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  onPress={() => {
                    const value = dropValues[item.position];
                    setDropValues((prev) => ({ ...prev, [item.position]: null }));
                    setOptions((prev) => [
                      ...prev,
                      originalOptions.find((opt) => opt.value === value),
                    ]);
                  }}
                >
                  <Text className="text-4xl font-outfit_sb text-green-500">
                    {dropValues[item.position]}
                  </Text>
                </Pressable>
              )}
            </View>
          ) : (
            <Text
              key={`text-${index}`}
              className="text-4xl mx-2 font-outfit_sb text-slate-600"
            >
              {item}
            </Text>
          )
        )}
      </View>

      <View className="flex-row flex-wrap justify-around">
        {draggables.map((draggable) => (
          <Animated.View
            key={`draggable-${draggable.id}`}
            style={{
              transform: [{ translateX: draggable.position.x }, { translateY: draggable.position.y }],
              zIndex: isDragging ? 500 : 1,
            }}
            {...draggable.panResponder.panHandlers}
          >
            <Pressable
              className="text-3xl border-4 border-slate-500 bg-green-100 px-6 py-3 rounded-md m-1"
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              onPress={() => {
                const success = handleTap(draggable.value);
                if (success) {
                  setOptions((prev) => prev.filter((item) => item.value !== draggable.value));
                }
              }}
            >
              <Text className="font-outfit_sb text-slate-600 text-3xl">{draggable.value}</Text>
            </Pressable>
          </Animated.View>
        ))}
      </View>

      <Button className="mt-6 w-full h-16 pt-4 items-center" variant="primary" onPress={checkAnswer}>
        <Text className="text-white text-2xl ">Check Answer </Text>
      </Button>
    </View>
  );
};

export default DragAndDropMultiple;