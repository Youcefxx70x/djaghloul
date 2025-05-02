// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, View, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';

const AnimatedView = Animated.createAnimatedComponent(View);

const TAB_ICONS = {
  //courses: 'book-open',
  learn: 'calculator',
  shop: 'cart',
  leaderBoard: 'trophy',
  quests: 'sword-cross',
};

export default function TabsLayout() {
  return (
    <View style={styles.container}>
       <StatusBar translucent backgroundColor="transparent" style="light" />
      <Tabs
        screenOptions={{
          
          tabBarShowLabel: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: '#FF6B6B',
          tabBarInactiveTintColor: '#4ECDC4',
          tabBarBackground: () => (
            <View
              
              style={[styles.tabBarBackground, {
                borderTopWidth: 3,
                //borderColor: 'rgba(255,200,180,0.15)'
              }]}
            />
          ),
        }}
      >
        {Object.entries(TAB_ICONS).map(([name, icon]) => (
          <Tabs.Screen
            key={name}
            name={name}
            options={{
              headerShown:false,
              tabBarIcon: ({ focused }) => (
                <TabIcon 
                  focused={focused}
                  iconName={icon}
                />
              ),
            }}
          />
        ))}
      </Tabs>

      {/* Optimized Floating Button */}
      <Pressable
        style={styles.floatingButton}
        onPress={() => console.log('FAB pressed')}
      >
        <LinearGradient
          colors={['#FF6B6B', '#FF8E53']}
          style={styles.fabGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <MaterialCommunityIcons 
            name="gamepad" 
            size={38} 
            color="white" 
            style={{ transform: [{ rotate: '-3deg' }] }}
          />
          <View style={styles.plusBadge}>
            <MaterialCommunityIcons name="plus" size={16} color="white" />
          </View>
        </LinearGradient>
      </Pressable>
    </View>
  );
}

function TabIcon({ focused, iconName }: { focused: boolean; iconName: string }) {
  const iconAnimation = useAnimatedStyle(() => ({
    transform: [
      { 
        scale: withSpring(focused ? 1.3 : 1, {
          damping: 8,
          stiffness: 150,
          mass: 0.5
        })
      },
      { translateY: withSpring(focused ? -8 : 0) } // Reduced vertical movement
    ]
  }));

  const backgroundAnimation = useAnimatedStyle(() => ({
    opacity: withSpring(focused ? 1 : 0),
    transform: [{ scale: withSpring(focused ? 1 : 0.5) }]
  }));

  return (
    <View style={styles.iconContainer}>
      <AnimatedView style={[styles.iconBackground, backgroundAnimation]} />
      <AnimatedView style={iconAnimation}>
        <MaterialCommunityIcons
          name={iconName as any}
          size={34}
          color={focused ? '#FF6B6B' : '#4ECDC4'}
        />
      </AnimatedView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#C8FACD', // Match your main background
  },
  tabBar: {
    height: 60,
    width: '100%',
    
    borderTopWidth: 4,
    borderRightWidth: 6,
    borderLeftWidth: 6,
    elevation: 8,
    shadowColor: '#FFD3B0',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    backgroundColor: '#ffff', // Warm parchment color
  },
  tabBarBackground: {
    ...StyleSheet.absoluteFillObject,
    
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
   // backgroundColor: '#f5f0f0', // Solid color fallback
    borderTopWidth: 1,
    borderColor: 'rgba(255,220,200,0.2)',
    opacity: 0
  },
  iconContainer: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden', // Prevent overflow
  },
  iconBackground: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FF6B6B20',
  },
  floatingButton: {
    position: 'absolute',
    bottom: 65, // Adjusted position
    alignSelf: 'center',
    width: 64,
    height: 64,
    borderRadius: 20,
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    transform: [{ rotate: '3deg' }],
    overflow: 'hidden',
    zIndex: 1, // Keep below tab bar
  },
  fabGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#4ECDC4',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
});