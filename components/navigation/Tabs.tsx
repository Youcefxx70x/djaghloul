import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import LeaderBoard from "@/app/(main)/leaderBoard";
import Learn from "@/app/(main)/learn";
import Quests from "@/app/(main)/quests";
import Shop from "@/app/(main)/shop";
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { hp, wp } from '@/lib/helpers/common';
import React from 'react';
import Animated, { 
  useAnimatedStyle, 
  withTiming, 
  useSharedValue, 
  Easing
} from 'react-native-reanimated';

// Import SVG assets
import BookSvg from '@/assets/svgs/tab/Books.svg';
import TrophySvg from '@/assets/svgs/tab/Coup.svg';
import TargetSvg from '@/assets/svgs/tab/Target.svg';
import ChestSvg from '@/assets/svgs/tab/Treasure.svg';
import { useSoundEffect } from '~/lib/useSoundEffects';
import { useSoundStore } from '~/store/useSound';

const Tab = createBottomTabNavigator();

// Animated SVG Tab Icon with enhanced scaling and color vibrancy
const AnimatedTabIcon = ({ svgSource, focused }:any) => {
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);
  
  React.useEffect(() => {
    scale.value = withTiming(focused ? 1.4 : 1.2, {
      duration: 250,
      easing: Easing.out(Easing.ease)
    });
    
    translateY.value = withTiming(focused ? -10 : 0, {
      duration: 250,
      easing: Easing.out(Easing.ease)
    });
    
    opacity.value = withTiming(focused ? 1 : 0.5, {
      duration: 250,
      easing: Easing.out(Easing.ease)
    });
  }, [focused, scale, translateY, opacity]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scale.value },
        { translateY: translateY.value }
      ],
      opacity: opacity.value
    };
  });

  return (
    <Animated.View style={[styles.iconContainer, animatedStyle]}>
      {React.cloneElement(svgSource, {
        width: wp(10),
        height: wp(10),
        color: focused ? '#FFD700' : '#B0E0B0', // Bright gold for active, soft green for inactive
        fill: focused ? '#FFD700' : '#B0E0B0'
      })}
    </Animated.View>
  );
};

// Tab Background with a subtle glow effect
const TabBackground = ({ focused }:{focused:boolean}) => {
  const opacity = useSharedValue(0);
  
  React.useEffect(() => {
    opacity.value = withTiming(focused ? 1 : 0, {
      duration: 250,
      easing: Easing.out(Easing.ease)
    });
  }, [focused, opacity]);

  const backgroundStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });

  return (
    <Animated.View style={[styles.tabButtonBackground, backgroundStyle]} />
  );
};

// Custom Tab Button with larger tap area
const CustomTabBarButton = ({ children, onPress, accessibilityState }: any) => {
  const focused = accessibilityState?.selected ?? false;
  const { playButtonSound } = useSoundStore();

  return (
    <TouchableOpacity
      onPress={() => {
        onPress();
        playButtonSound(); // Play preloaded sound
      }}
      activeOpacity={0.8}
      className="flex-1 items-center justify-center"
    >
      <TabBackground focused={focused} />
      {children}
    </TouchableOpacity>
  );
};

const Tabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: [
          styles.tabBar,
          styles.shadow,
        ],
        headerShown: false,
      }}
    >
      <Tab.Screen 
        name="learn" 
        component={Learn}
        options={{
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon svgSource={<BookSvg />} focused={focused} />
          ),
          tabBarButton: (props) => <CustomTabBarButton {...props} />,
        }}
      />
      <Tab.Screen 
        name="leaderboard" 
        component={LeaderBoard}
        options={{
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon svgSource={<TrophySvg />} focused={focused} />
          ),
          tabBarButton: (props) => <CustomTabBarButton {...props} />,
        }}
      />
      <Tab.Screen 
        name="shop" 
        component={Shop}
        options={{
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon svgSource={<ChestSvg />} focused={focused} />
          ),
          tabBarButton: (props) => <CustomTabBarButton {...props} />,
        }}
      />
      <Tab.Screen 
        name="Quests" 
        component={Quests}
        options={{
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon svgSource={<TargetSvg />} focused={focused} />
          ),
          tabBarButton: (props) => <CustomTabBarButton {...props} />,
        }}
      />
      
    </Tab.Navigator>
  );
};

export default Tabs;

// Styles refined for a playful, accessible kids' design
const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: hp(0.4) },
    shadowOpacity: 0.4,
    shadowRadius: wp(4),
    elevation: 8,
  },
  tabBar: {
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'absolute',
    //bottom: hp(2.5),
    //backgroundColor: "#32CD32", // Bright lime green for vibrancy
    backgroundColor: "#fff",
    paddingHorizontal: wp(2),
    height: hp(8), // Retained as requested
    borderRadius: wp(4), // More rounded for a softer look
    //marginHorizontal: wp(6),
    borderWidth: 2,
    borderColor:"grey"
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: hp(6),
    width: wp(14),
  },
  tabButton: {
    justifyContent: 'center',
    alignItems: 'center',
    height: hp(6),
    width: wp(22), // Slightly larger tap area for kids
    borderRadius: wp(6),
    overflow: 'visible',
  },
  tabButtonBackground: {
    position: 'absolute',
    width: wp(20),
    height: hp(5),
    borderRadius: wp(6),
    backgroundColor: '#25b325', // Forest green for active tab contrast
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    borderWidth: 0.2,
    borderColor:"lime"

  }
});