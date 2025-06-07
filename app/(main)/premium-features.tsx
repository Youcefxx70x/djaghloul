import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Easing, Image, SafeAreaView,TouchableOpacity } from 'react-native';
import { Button } from '~/components/ui/button';
import { useRouter } from 'expo-router';
import { hp, wp } from '~/helpers/common';
import { GluestackDrawer } from '~/components/ui/GluestackDrawer';
import PremiumDrawer from '~/components/main/shop/PremiumDrawer';
import LottieView from 'lottie-react-native';
import HeaderBar from '~/components/HeaderBar';
import { AntDesign} from "@expo/vector-icons";

export default function PremiumFeaturesScreen() {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const router = useRouter();
  const glowAnim = useRef(new Animated.Value(0)).current;
  const alertAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  useEffect(() => {
    if (showSuccess) {
      Animated.timing(alertAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start();
    } else {
      alertAnim.setValue(0);
    }
  }, [showSuccess]);

  const handleBuy = () => {
    setDrawerVisible(true);
  };

  const handleDrawerBuy = () => {
    setDrawerVisible(false);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      router.replace('/learn');
    }, 2000);
  };

  const glow = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.5, 1],
  });

  return (
    <SafeAreaView style={{flex:1}}>
    <View style={styles.container}>
        <HeaderBar
        
                  first={<TouchableOpacity onPress={() => router.back()} style={{ padding: 12 }}>
                    <AntDesign name="arrowleft" size={24} color="black" />
                  </TouchableOpacity>}
                  
                />
      <LottieView
        source={require('@/assets/lotties/target.json')}
        autoPlay
        loop
        style={styles.headerLottie}
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>مميزات الحساب المميز</Text>
        <View style={styles.featuresRow}>
          <Animated.View style={[styles.featureCard, { shadowOpacity: glowAnim }]}>
            <Image source={require('@/assets/icons/heart.png')} style={styles.featureIcon} />
            <Text style={styles.featureTitle}>قلوب غير محدودة</Text>
            <Text style={styles.featureDesc}>العب وتعلم بلا حدود أو توقف!</Text>
          </Animated.View>
          <Animated.View style={[styles.featureCard, { shadowOpacity: glowAnim }]}>
            <Image source={require('@/assets/icons/heart.png')} style={styles.featureIcon} />
            <Text style={styles.featureTitle}>تحديات خاصة</Text>
            <Text style={styles.featureDesc}>تجارب حصرية ومكافآت مميزة</Text>
          </Animated.View>
        </View>
        <Animated.View style={[styles.featureCard, { alignSelf: 'center', width: '90%', shadowOpacity: glowAnim }]}>
          <Image source={require('@/assets/icons/matchy.png')} style={styles.featureIcon} />
          <Text style={styles.featureTitle}>ميزات متقدمة أكثر</Text>
          <Text style={styles.featureDesc}>أدوات وتحليلات متطورة لتسريع تقدمك</Text>
        </Animated.View>
        <Button style={styles.buyButton} onPress={handleBuy}>
          <Text style={styles.buyButtonText}>شراء الحساب المميز</Text>
        </Button>
      </ScrollView>
      <GluestackDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)}>
        <PremiumDrawer onBuy={handleDrawerBuy} />
      </GluestackDrawer>
      {showSuccess && (
        <Animated.View style={[styles.successAlert, { opacity: alertAnim, transform: [{ scale: alertAnim }] }]}>
          <LottieView
            source={require('@/assets/lotties/dog.json')}
            autoPlay
            loop={false}
            style={{ width: wp(20), height: hp(10) }}
          />
          <Text style={styles.successText}>تم الشراء بنجاح! 🎉</Text>
        </Animated.View>
      )}
    </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'purple',
    justifyContent: 'center',
    alignItems:"center"
  },
  headerLottie: {
    width: wp(40),
    height: hp(18),
    alignSelf: 'center',
    marginTop: hp(4),
    marginBottom: -hp(2),
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: wp(6),
    paddingTop: 0,
  },
  title: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(4),
    color: 'white',
    marginBottom: hp(2),
    textAlign: 'center',
    letterSpacing: 1,
  },
  featuresRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: hp(2),
  },
  featureCard: {
    backgroundColor: '#fff',
    borderRadius: wp(5),
    padding: wp(4),
    marginHorizontal: wp(1),
    width: '46%',
    alignItems: 'center',
    shadowColor: '#FF3366',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  featureIcon: {
    width: wp(12),
    height: hp(6),
    marginBottom: hp(1),
    resizeMode: 'contain',
  },
  featureTitle: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(3),
    color: '#7B2CBF',
    marginBottom: hp(0.5),
    textAlign: 'center',
  },
  featureDesc: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(1.9),
    color: '#555',
    textAlign: 'center',
  },
  buyButton: {
    
    backgroundColor: '#FF3366',
    borderRadius: wp(4),
    paddingVertical: hp(2),
    width: '100%',
    height : hp(8),
    marginTop: hp(3),
    marginBottom: hp(2),
    zIndex: 2,
    shadowColor: '#FF3366',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  buyButtonGlow: {
    position: 'absolute',
    left: wp(8),
    right: wp(8),
    bottom: hp(7),
    height: hp(7),
    borderRadius: wp(4),
    backgroundColor: '#FF3366',
    opacity: 0.4,
    zIndex: 1,
  },
  buyButtonText: {
    color: '#fff',
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(2.8),
    textAlign: 'center',
    letterSpacing: 1,
  },
  successAlert: {
    position: 'absolute',
    bottom: hp(20),
    left: wp(10),
    right: wp(10),
    backgroundColor: 'green',
    borderRadius: wp(4),
    padding: hp(3),
    alignItems: 'center',
    shadowColor: '#7B2CBF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  successText: {
    color: 'white',
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(2.5),
    textAlign: 'center',
    marginLeft: wp(2),
  },
});