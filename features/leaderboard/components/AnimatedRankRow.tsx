import React, { useCallback, useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { hp, wp } from '@/lib/helpers/common';

interface AnimatedRankRowProps {
  children: React.ReactNode;
  isCurrentUser: boolean;
}

export const AnimatedRankRow: React.FC<AnimatedRankRowProps> = ({ children, isCurrentUser }) => {
  const translateY = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const isAnimating = useRef(false);

  const startAnimation = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    translateY.setValue(0);
    scale.setValue(1);
    opacity.setValue(0);
    rotate.setValue(0);

    Animated.parallel([
      Animated.loop(
        Animated.sequence([
          Animated.spring(translateY, {
            toValue: -2,
            useNativeDriver: true,
            damping: 9,
            mass: 0.8,
            stiffness: 50,
          }),
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
            damping: 3,
            mass: 0.8,
            stiffness: 100,
          }),
        ])
      ),
      Animated.loop(
        Animated.sequence([
          Animated.spring(scale, {
            toValue: 1.02,
            useNativeDriver: true,
            damping: 5,
            mass: 0.8,
            stiffness: 50,
          }),
          Animated.spring(scale, {
            toValue: 1,
            useNativeDriver: true,
            damping: 5,
            mass: 0.8,
            stiffness: 50,
          }),
        ])
      ),
      Animated.loop(
        Animated.sequence([
          Animated.timing(rotate, {
            toValue: 0.5,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(rotate, {
            toValue: -0.5,
            duration: 2000,
            useNativeDriver: true,
          }),
        ])
      ),
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.loop(
          Animated.sequence([
            Animated.timing(opacity, {
              toValue: 0.7,
              duration: 1200,
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0.3,
              duration: 1200,
              useNativeDriver: true,
            }),
          ])
        ),
      ]),
    ]).start();
  }, []);

  useEffect(() => {
    if (isCurrentUser) {
      const timer = setTimeout(() => {
        startAnimation();
      }, 500);

      return () => {
        clearTimeout(timer);
        isAnimating.current = false;
      };
    }
  }, [isCurrentUser, startAnimation]);

  if (!isCurrentUser) {
    return <View style={styles.rankRow}>{children}</View>;
  }

  const spin = rotate.interpolate({
    inputRange: [-1, 1],
    outputRange: ['-1deg', '1deg'],
  });

  return (
    <View style={styles.rankRowContainer}>
      <Animated.View
        style={[
          styles.rankRow,
          styles.currentUserRow,
          {
            transform: [{ translateY }, { scale }, { rotate: spin }],
          },
        ]}
      >
        <Animated.View style={[styles.animatedOverlay, { opacity }]} />
        <LinearGradient
          colors={['transparent', 'rgba(34, 197, 94, 0.1)', 'transparent']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.shine}
        />
        {children}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  rankRowContainer: {
    shadowColor: '#22C55E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginHorizontal: wp(2),
  },
  rankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: wp(3),
    padding: wp(2),
    height: hp(8),
    borderWidth: 2,
    borderColor: '#E5E7EB',
    position: 'relative',
    overflow: 'hidden',
  },
  currentUserRow: {
    borderColor: '#22C55E',
    backgroundColor: '#F0FDF4',
    borderWidth: 3,
    borderStyle: 'solid',
    shadowColor: '#22C55E',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  animatedOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#22C55E',
    borderRadius: wp(3),
  },
  shine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    transform: [{ skewX: '-20deg' }],
  },
});
