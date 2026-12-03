// components/CorrectLottie.tsx
import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import LottieView from 'lottie-react-native';
import successAnimation from "@/assets/lotties/correct.json"; 
import { hp, wp } from '~/lib/helpers/common';


const CorrectLottie = () => {
  return (
    <View style={styles.overlay}>
      <LottieView
        source={successAnimation}
        autoPlay
        loop={false}
        style={styles.lottie}
      />
    </View>
  );
};

const styles = StyleSheet.create({
    overlay: {
        position: 'absolute',
        top: -hp(15), // Adjusted to cover the entire screen
        width: wp(100),
        height: hp(120), 
        backgroundColor: 'rgba(170, 200, 160, 0.95)', // light blue with 0.9 opacity
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1999,
    },
    lottie: {
        width: wp(123),
        height: hp(121),
    },
});

export default CorrectLottie;
