import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  PanResponder,
  Animated,
  LayoutRectangle,
  TouchableOpacity,
  Image,
  ImageSourcePropType,
} from 'react-native';
import { Button } from '~/components/ui/button';
import { hp, wp } from '~/helpers/common';

// Shape assets
const SHAPE_ICONS: Record<string, ImageSourcePropType> = {
  circle: require('@/assets/images/pinch.png'),
  square: require('@/assets/images/square.png'),
  triangle: require('@/assets/images/triangle.png'),
  woodn: require('@/assets/images/woodn.jpg'),
  eggs: require('@/assets/images/eggs.png'),
  wal: require('@/assets/images/wal.png'),
  bullerdred: require('@/assets/images/bullered.png'),
  bullerdblue: require('@/assets/images/bullerdblue.png'),
  bullerdgreen: require('@/assets/images/bullerdgreen.png'),
};

interface DragDropScreenProps {
  challenge: {
    id: number;
    question: string;
    explanation: string;
    challenge_data: {
      requiredShapes: Record<string, number>;
      initialShapes?: Record<string, number>;
    };
  };
  onAnswer: (isCorrect: boolean, challengeId: number) => void;
  checkBtnDisplay: boolean;
  speak: (text: string) => Promise<void>;
}

type PlacedShape = {
  type: string;
  id: string;
  isInitial?: boolean;
};

const SHAPE_SIZE = wp(16);
const DROP_ZONE_SHAPE_SIZE = wp(16);
const MAX_USER_SHAPES = 16;


const DragDropScreen: React.FC<DragDropScreenProps> = ({
  challenge,
  onAnswer,
  checkBtnDisplay,
  speak,
}) => {
  const [initialShapes, setInitialShapes] = useState<PlacedShape[]>([]);
  const [userShapes, setUserShapes] = useState<PlacedShape[]>([]);
    const bounceAnim = useRef(new Animated.Value(0)).current;
  
  const [dropZoneLayout, setDropZoneLayout] = useState<LayoutRectangle | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong' | null; message: string }>({
    type: null,
    message: '',
  });

  const { requiredShapes, initialShapes: initialConfig = {} } = challenge.challenge_data;
  const dropZoneRef = useRef<View>(null);

  // Initialize shapes when challenge changes
  useEffect(() => {
    Animated.loop(
          Animated.sequence([
            Animated.timing(bounceAnim, {
              toValue: 1,
              duration: 600,
              useNativeDriver: true,
              
            }),
            Animated.timing(bounceAnim, {
              toValue: 0,
              duration: 600,
              useNativeDriver: true,
            }),
          ])
        ).start();
    const newInitial: PlacedShape[] = [];
    Object.entries(initialConfig).forEach(([type, count]) => {
      for (let i = 0; i < count; i++) {
        newInitial.push({
          type,
          id: `initial-${type}-${i}-${Date.now()}`, // Unique ID
          isInitial: true,
        });
      }
    });
    setInitialShapes(newInitial);
    setUserShapes([]);
    setFeedback({ type: null, message: '' });
  }, [challenge.id]);

  const handleDrop = (type: string) => {
    setUserShapes(prev => {
      if (prev.length >= MAX_USER_SHAPES) return prev;
      return [...prev, {
        type,
        id: `user-${type}-${Date.now()}`,
      }];
    });
    setFeedback({ type: null, message: '' });
  };


  const handleRemove = (id: string) => {
    setUserShapes(prev => prev.filter(shape => shape.id !== id));
  };

  const checkAnswer = async () => {
    const countsCorrect = Object.entries(requiredShapes).map(
      ([type, required]) => {
        const initialCount = initialShapes.filter(s => s.type === type).length;
        const userCount = userShapes.filter(s => s.type === type).length;
        return initialCount + userCount === required;
      }
    );

    const isCorrect = countsCorrect.every(Boolean);

    await speak(isCorrect ? "صَحيحْ" : "خَطأ");
    setFeedback({
      type: isCorrect ? 'correct' : 'wrong',
      message: isCorrect ? 'Correct! 🎉' : challenge.explanation,
    });
    onAnswer(isCorrect, challenge.id);
  };

  const createPanResponder = (type: string) => {
    const pan = useRef(new Animated.ValueXY()).current;

    const panResponder = PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (e) => {
        const { pageX, pageY } = e.nativeEvent;
        const inZone = dropZoneLayout &&
          pageX >= dropZoneLayout.x &&
          pageX <= dropZoneLayout.x + dropZoneLayout.width &&
          pageY >= dropZoneLayout.y + hp(15) &&
          pageY <= dropZoneLayout.y + dropZoneLayout.height + hp(18);

        if (inZone) handleDrop(type);
        Animated.spring(pan, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
      },
      onPanResponderTerminate: () => {
        Animated.spring(pan, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
      },
    });

    return { pan, panResponder };
  };

  return (
    <View className="flex-1 justify-around">
      <Text className="text-[26px] text-center text-[#2D2D2D] font-lalezar">
        {challenge.question}
      </Text>

      <Text className="text-center text-2xl text-black font-bold
       bg-yellow-400 p-1 rounded-2xl">
        {challenge.explanation}
      </Text>

      <View
        ref={dropZoneRef}
        className="self-center h-[47%] w-[90%] bg-[#F0F4F3] rounded-2xl border-[3px] border-[#E5E5E5] p-4"
        onLayout={e => setDropZoneLayout(e.nativeEvent.layout)}
      >
        <View className="flex-row flex-wrap items-center">
          {[...initialShapes, ...userShapes].map(shape => (
            <TouchableOpacity
              key={shape.id}
              onPress={() => !shape.isInitial && handleRemove(shape.id)}
              className="m-1"
            >
              <Image
                source={SHAPE_ICONS[shape.type]}
                style={{ width: DROP_ZONE_SHAPE_SIZE, height: DROP_ZONE_SHAPE_SIZE }}
                resizeMode="contain"
              />
            </TouchableOpacity>
          ))}
        </View>
      </View>
       <Animated.View
               style={{
                 transform: [{
                   translateY: bounceAnim.interpolate({
                     inputRange: [0, 1],
                     outputRange: [0, -10]
                   })
                 }]
               }}
             >
      <View className="flex-row justify-around py-5 rounded-2xl bg-[#d8e7e3] border-[3px] border-green-600">
        {Object.keys(requiredShapes).map(type => {
          const { pan, panResponder } = createPanResponder(type);
          return (
            <Animated.View
              key={type}
              {...panResponder.panHandlers}
              style={[
                pan.getLayout(),
                {
                  width: SHAPE_SIZE,
                  height: SHAPE_SIZE,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 5,
                  
                },
              ]}
            >
              <Image 
                source={SHAPE_ICONS[type]} 
                style={{ width: SHAPE_SIZE, height: SHAPE_SIZE }} 
              />
            </Animated.View>
          );
        })}
      </View>
        </Animated.View>
      {checkBtnDisplay && (
        <Button variant={'secondary'} className='h-[10%] pt-5 rounded-xl ' onPress={checkAnswer}>
          <Text className='font-lalezar text-2xl text-white'>
            {feedback.type === 'wrong' ? 'Try Again' : 'Check Answer'}
          </Text>
        </Button>
      )}
    </View>
  );
};

export default DragDropScreen;