import React from 'react';
import { StyleSheet, View,Text ,Button} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue ,withSpring} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import MascotSvg from '~/assets/imgs/frame.svg';

const Index = () => {
    const width = useSharedValue(50);
    const translateX =useSharedValue(0);

    const handlePress = () => {
        translateX.value += 50;
        
    };

    const ret = () => {
        translateX.value = 0;
        
    };
    const animatedStyle=useAnimatedStyle(()=>({
        transform:[{translateX:withSpring(translateX.value*2)}]
    }))
  
    return (
      <View style={{ flex: 1, alignItems: 'center',justifyContent:'center' }}>
        <Animated.View
          style={[styles.box, animatedStyle]}
        />
        <Button onPress={handlePress} title="Click me" />
        <Button onPress={ret} title="return"  />
        <MascotSvg 
        width={200} 
        height={200} />
      </View>
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    box: {
      height: 120,
      width: 120,
      backgroundColor: '#b58df1',
      borderRadius: 20,
      marginVertical: 50,
    },
  });

export default Index;



