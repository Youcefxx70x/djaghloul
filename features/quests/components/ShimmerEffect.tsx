import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet } from 'react-native';
import { hp, wp } from '~/lib/helpers/common';

interface ShimmerEffectProps {
  progress?: number;
}

export const ShimmerEffect: React.FC<ShimmerEffectProps> = ({ progress = 1 }) => {
  const shimmerAnim = useRef(new Animated.Value(0)).current;
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    const animate = () => {
      shimmerAnim.setValue(0);
      animationRef.current = Animated.timing(shimmerAnim, {
        toValue: 1,
        duration: 2500,
        useNativeDriver: true,
        easing: Easing.linear,
      });

      animationRef.current.start(({ finished }: { finished: boolean }) => {
        if (finished && animationRef.current) {
          animate();
        }
      });
    };

    animate();

    return () => {
      if (animationRef.current) {
        animationRef.current.stop();
      }
      shimmerAnim.setValue(0);
    };
  }, [progress]);

  const translateX = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-wp(20), wp(80) * progress],
  });

  return (
    <Animated.View
      style={[
        StyleSheet.absoluteFillObject,
        {
          transform: [{ translateX }],
          backgroundColor: 'rgba(255, 255, 255, 0.3)',
          width: wp(20),
          height: hp(6),
          left: 0,
        },
      ]}
    />
  );
};
