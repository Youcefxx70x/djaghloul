import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import LottieView from 'lottie-react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming , withRepeat, Easing,withSequence} from 'react-native-reanimated';

const Snail = () => {
 


    const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);

  useEffect(() => {
    // Horizontal oscillation: from -100 to 100 and back.
    translateX.value = withRepeat(
      withTiming(900, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
      -1,  // -1 means infinite
      true // reverse: true makes it go back to -100 automatically
    );

    // Zigzag in Y: 0 -> -30 -> 0 -> 30 -> 0 continuously.
    translateY.value = withRepeat(
      withSequence(
        withTiming(-30, { duration: 500, easing: Easing.linear }),
        withTiming(0, { duration: 500, easing: Easing.linear }),
        withTiming(30, { duration: 500, easing: Easing.linear }),
        withTiming(0, { duration: 500, easing: Easing.linear })
      ),
      -1, // infinite
      false
    );

    // Big scale: from 1 to 2 and back.
    scale.value = withRepeat(
      withTiming(2, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value }
    ],
  }));
    return (
        <View className="absolute z-0 ">
        <Animated.View style={animatedStyle}>
        <LottieView
          source={require('../../assets/lotties/snail.json')}
          autoPlay
          loop
          style={styles.animation}
          
        />
      </Animated.View>
      </View>
    );
}

const styles = StyleSheet.create({
    container: { justifyContent: 'center', alignItems: 'center' },
    animation: { width: 70, height: 70 },
  });

export default Snail;
