import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  PanResponder,
  Animated,
  StyleSheet,
  LayoutRectangle,
  TouchableOpacity,
  Image,
  ImageSourcePropType,
} from 'react-native';
import { Button } from '~/components/ui/button';
import { hp } from '~/helpers/common';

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

const SHAPE_SIZE = hp(10);
const DROP_ZONE_SHAPE_SIZE = hp(10.5);
const MAX_USER_SHAPES = 8;


const DragDropScreen: React.FC<DragDropScreenProps> = ({
  challenge,
  onAnswer,
  checkBtnDisplay,
  speak,
}) => {
  const [initialShapes, setInitialShapes] = useState<PlacedShape[]>([]);
  const [userShapes, setUserShapes] = useState<PlacedShape[]>([]);
  const [dropZoneLayout, setDropZoneLayout] = useState<LayoutRectangle | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong' | null; message: string }>({
    type: null,
    message: '',
  });

  const { requiredShapes, initialShapes: initialConfig = {} } = challenge.challenge_data;
  const dropZoneRef = useRef<View>(null);

  // Initialize shapes when challenge changes
  useEffect(() => {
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
          pageY >= dropZoneLayout.y+hp(15) &&
          pageY <= dropZoneLayout.y + dropZoneLayout.height+hp(18);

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
    <View style={styles.container}>
      <Text style={styles.questionText}>{challenge.question}</Text>

      <Text style={styles.countText}>
        {Object.entries(requiredShapes)
          .map(([type, req]) => `${type} × ${req}`)
          .join(' ')}
      </Text>

      <View
        ref={dropZoneRef}
        style={styles.dropZone}
        onLayout={e => setDropZoneLayout(e.nativeEvent.layout)}
      >
        <View style={styles.placedShapesContainer}>
          {[...initialShapes, ...userShapes].map(shape => (
            <TouchableOpacity
              key={shape.id}
              onPress={() => !shape.isInitial && handleRemove(shape.id)}
              style={styles.shapeWrapper}
            >
              <Image
                source={SHAPE_ICONS[shape.type]}
                style={styles.dropZoneImage}
                resizeMode="contain"
              />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.shapesContainer}>
        {Object.keys(requiredShapes).map(type => {
          const { pan, panResponder } = createPanResponder(type);
          return (
            <Animated.View
              key={type}
              {...panResponder.panHandlers}
              style={[pan.getLayout(), styles.draggableShape]}
            >
              <Image source={SHAPE_ICONS[type]} style={styles.draggableImage} />
            </Animated.View>
          );
        })}
      </View>

      {checkBtnDisplay && (
      
          <Button variant={'secondary'} className='h-[10%] pt-5 rounded-xl' onPress={checkAnswer}>
            <Text className='font-lalezar text-2xl text-white'>
            {feedback.type === 'wrong' ? 'Try Again' : 'Check Answer'}
            </Text>
          </Button>
      )}

      {feedback.type && (
        <Text style={[
          styles.feedbackText,
          feedback.type === 'correct' ? styles.correctFeedback : styles.wrongFeedback
        ]}>
          {feedback.message}
        </Text>
      )}
    </View>
  );
};

// Styles remain the same as previous version
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-around'},
  questionText: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    color: '#2D2D2D',
    marginVertical: 8,
  },
  countText: { textAlign: 'center', marginBottom: 12, fontSize: 16, color: '#555' },
  dropZone: {
    alignSelf: 'center',
    height:'47%',
    width: '90%',
    backgroundColor: '#F0F4F3',
    borderRadius: 16,
    borderWidth: 3,
    borderColor: '#E5E5E5',
    padding: 10,
    marginVertical: 10,
    
    
  },
  placedShapesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  shapeWrapper: { margin: 4 },
  shapesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    borderRadius: 16,
    backgroundColor: '#E2FFCD',
    borderWidth: 3,
    borderColor: 'green',
  },
  draggableShape: {
    width: SHAPE_SIZE,
    height: SHAPE_SIZE,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  draggableImage: { width: SHAPE_SIZE, height: SHAPE_SIZE },
  dropZoneImage: { width: DROP_ZONE_SHAPE_SIZE, height: DROP_ZONE_SHAPE_SIZE },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    elevation: 3,
    height: hp(7),
     paddingTop: 5 
  },
  check: { backgroundColor: '#58CC02' },

  buttonText: { color: 'white', fontSize: 22, fontFamily: 'Lalezar_400Regular'},
  feedbackText: { textAlign: 'center', marginTop: 12, fontSize: 18, padding: 8, borderRadius: 8 },
  correctFeedback: { backgroundColor: '#E8F5E9', color: '#2E7D32' },
  wrongFeedback: { backgroundColor: '#FFEBEE', color: '#C62828' },
});

export default DragDropScreen;