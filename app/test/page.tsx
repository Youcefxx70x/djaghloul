import React, { useEffect, useState } from 'react';
import { StyleSheet, View,ScrollView,Text,Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Dj from '../../assets/imgs/first_screen/dj.svg'
import Animated, { useSharedValue,
    useAnimatedStyle,
    withTiming,
    Easing,withSpring} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const Page = () => {
    const animationProgress = useSharedValue(0);
    const [bg,setBg]=useState("bg-[#58CC02]")
    const [color,setColor]=useState("text-slate-200")
    useEffect(() => {
        setTimeout(() =>{
            animationProgress.value = withTiming(1, {
                duration: 1000,
                easing: Easing.inOut(Easing.ease),
              });

        },2000)
   
      setTimeout(()=>{
        setBg("bg-[#bcff88]")
        setColor("text-[#58CC02]")


      },2900)

    }, []);
  
    // Animated styles for bottom text
    const bottomTextStyle = useAnimatedStyle(() => {
      return {
        transform: [
          { translateY: -animationProgress.value * height * 0.42 }, // Move up 30% of screen height
          { translateX: animationProgress.value * width * 0.2 }, // Move right 20% of screen width
        ],
      };
    });
  
    // Animated styles for image
    const imageStyle = useAnimatedStyle(() => {
      return {
        transform: [
          { translateX: -animationProgress.value * width * 0.2 }, // Move left 30% of screen width
        ],
      };
    });
  
    // Animated styles for top text
    const topTextStyle = useAnimatedStyle(() => {
      return {
        opacity: animationProgress.value,
        transform: [
          { 
            translateY: animationProgress.value * height * 0.2 // Move down 20% of screen height
          },
        ],
      };
    });
    
   

      {/* Bottom Text */}
    

   

   
 
    return (
          <SafeAreaView className={"h-full "+bg} >
                    <View className="h-full items-center justify-center " >
                            <Animated.Text style={[styles.topText, topTextStyle]}>
                                                         DESCENDING TEXT
                            </Animated.Text>
                                <Animated.View style={[styles.image, imageStyle]}><Dj/></Animated.View>
                                
                                
                                <Animated.View style={[styles.bottomText, bottomTextStyle]} >
                                            <Text className={`font-lalezar  text-[40px] ${color}` }> Djaghloul</Text>
                                </Animated.View>
                    </View>
            </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
    image: {
      width: 200,
      height: 200,
      position: 'absolute',
    },
    topText: {
      position: 'absolute',
      fontSize: 24,
      fontWeight: 'bold',
      fontFamily:'lalezar',
      color: 'darkgreen',
      top: '10%', // Start position (will be animated)
    },
    bottomText: {
      position: 'absolute',
      fontSize: 24,
      fontWeight: 'bold',
      color: '#333',
      bottom: '10%', // Start position (will be animated)
    },
  });

export default Page;
