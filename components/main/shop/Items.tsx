import { router } from 'expo-router';
import React, { useState, useRef, useEffect } from 'react';
import { Image, FlatList, Text, View, StyleSheet, ActivityIndicator, Animated, Easing } from 'react-native';
import { refillHearts } from '~/actions/user-progress';
import { Button } from '~/components/ui/button';
import { Progress, ProgressFilledTrack } from '~/components/ui/progresss';
import { hp, wp } from '~/helpers/common';
import { POINT_TO_REFILL } from '~/lib/helpers/common';
import { LinearGradient } from 'expo-linear-gradient';

type Props = {
  hearts: number;
  points: number;
  setRefresh: (b: boolean) => void;
};

type ShopItem = {
  id: string;
  type: 'hearts' | 'points';
  title: string;
  icon: any;
  colors: readonly [string, string];
  customContent: React.ReactNode;
};

// PulseCard animation from quests.tsx
const PulseCard = ({ children, style }: { children: React.ReactNode; style?: any }) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulse = Animated.sequence([
      Animated.timing(pulseAnim, {
        toValue: 1.03,
        duration: 1000,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing?.ease || undefined,
        useNativeDriver: true,
      })
    ]);
    Animated.loop(pulse).start();
    return () => {
      pulseAnim.stopAnimation();
    };
  }, []);

  return (
    <Animated.View style={[style, { transform: [{ scale: pulseAnim }] }]}>{children}</Animated.View>
  );
};

const Items = ({ hearts, points, setRefresh }: Props) => {
  const [pending, setPending] = useState(false);
  const missing = 5 - hearts;
  const cost = Math.floor(missing * POINT_TO_REFILL);

  const onRefillHearts = async (cost: number) => {
    setPending(true);
    try {
      await refillHearts(cost);
      setRefresh(true);
    } catch (e: any) {
      throw new Error(e.message);
    } finally {
      setPending(false);
    }
  };

  const shopItems: ShopItem[] = [
    {
      id: '1',
      type: 'hearts',
      title: 'املئ خزلن قلوبك',
      icon: require('@/assets/icons/heart.png'),
      colors: ['#FFDEE9', '#B5FFFC'] as const,
      customContent: (
        <LinearGradient
          colors={["#FFDEE9", "#B5FFFC"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heartCardGradient}
        >
          <View style={styles.heartCardContent}>
            <View style={styles.heartIconWrapper}>
              <Image
                source={require('@/assets/icons/heart.png')}
                style={styles.heartIcon}
              />
            </View>
            <Text style={styles.heartCardTitle}>املئ خزلن قلوبك</Text>
            <Button
              variant="primary"
              disabled={pending || hearts === 5 || points < cost}
              onPress={() => onRefillHearts(cost)}
              style={[styles.heartRefillButton, pending && styles.progressButtonDisabled]}
            >
              <View style={styles.heartProgressBarWrapper}>
                <Progress
                  value={(hearts * 100) / 5}
                  size="2xl"
                  orientation="horizontal"
                  className="h-full w-full rounded-xl  bg-white"
                >
                  <ProgressFilledTrack className="bg-red-500 absolute rounded-lg z-0 " />
                  <View style={styles.progressContent}>
                    {hearts === 5 ? (
                      <Text style={styles.fullText}>ممتلئ</Text>
                    ) : pending ? (
                      <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#FF3366" />
                        <Text style={[styles.costText, { color: '#FF3366', marginLeft: wp(2) }]}>جاري التعبئة...</Text>
                      </View>
                    ) : (
                      <View style={styles.costContainer}>
                        <Image
                          source={require('@/assets/icons/flash.png')}
                          style={styles.flashIcon}
                        />
                        <Text style={styles.costText}>{cost}</Text>
                      </View>
                    )}
                  </View>
                </Progress>
              </View>
            </Button>
          </View>
        </LinearGradient>
      )
    },
    {
      id: '2',
      type: 'points',
      title: 'احصل على المزيد من النقاط',
      icon: require('@/assets/icons/flash.png'),
      colors: ['#FFFFFF', '#FFF5F5'] as const,
      customContent: (
        <Button
          variant="primary"
          onPress={() => router.push('/(main)/(tabs)/learn')}
          style={styles.playButton}
        >
          <Text className='text-white font-lalezar text-3xl pt-3'>لعب</Text>
        </Button>
      )
    },

  ];

  const renderItem = ({ item }: { item: ShopItem }) => (
    <PulseCard style={styles.card}>
      <View>
        {item.id === '2' && (
          <View style={styles.cardHeader}>
            <Image
              source={item.icon}
              style={styles.cardIcon}
            />
            <Text style={styles.cardTitle}>{item.title}</Text>
          </View>
        )}
        {item.customContent}
      </View>
    </PulseCard>
  );

  return (
    <View style={styles.mainContainer}>
      <FlatList
        data={shopItems}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
        ItemSeparatorComponent={() => <View style={{ height: hp(2) }} />}
        ListHeaderComponent={<View style={{ height: hp(1) }} />}
        ListFooterComponent={<View style={{ height: hp(2) }} />}
        style={styles.flatList}
      />
    </View>
  );
};

export default Items;

const styles = StyleSheet.create({
  mainContainer: {
    width: '100%',
    flex: 1,
  },
  flatList: {
    width: '100%',
    flex: 1,
  },
  container: {
    paddingHorizontal: wp(2),
  },
  card: {
    borderRadius: wp(4),
    padding: wp(4),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(0.5) },
    shadowOpacity: 0.1,
    shadowRadius: wp(2),
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    width: '100%',
    backgroundColor: 'white',

  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  cardIcon: {
    width: wp(11),
    height: hp(6),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(0.25) },
    shadowOpacity: 0.2,
    shadowRadius: wp(1),
  },
  cardTitle: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(2.8),
    color: '#1F2937',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  progressButton: {
    height: hp(8),
    width: '100%',
    borderRadius: wp(3),
    overflow: 'hidden',

  },
  progressContent: {
    alignItems: 'center',
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    zIndex: 10,

  },
  fullText: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(2.5),
    color: 'white',
    letterSpacing: wp(0.5),
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  costContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
  },
  flashIcon: {
    width: wp(6),
    height: wp(6),
    marginRight: wp(2),
    tintColor: 'gold',

  },
  costText: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(3),
    color: 'gold',
    letterSpacing: wp(0.5),
    textShadowColor: 'black',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  playButton: {
    height: hp(6),
    width: '100%',
    marginTop: hp(1),
    backgroundColor: '#0EA5E9',
    borderColor: '#0EA5E9',
    borderWidth: 1,
    borderRadius: wp(3),

    justifyContent: 'center',
  },
  playButtonText: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(2.8),
    color: 'white',
    letterSpacing: wp(0.5),
    paddingTop: hp(3),



  },
  progressButtonDisabled: {
    opacity: 0.7,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
  },
  heartCardGradient: {
    borderRadius: wp(4),
    padding: wp(4),
    shadowColor: '#FF3366',
    shadowOffset: { width: 0, height: hp(0.5) },
    shadowOpacity: 0.15,
    shadowRadius: wp(2),
    elevation: 6,
    marginBottom: hp(1),
  },
  heartCardContent: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  heartIconWrapper: {
    backgroundColor: 'white',
    borderRadius: wp(8),
    padding: wp(3),
    marginBottom: hp(1),
    shadowColor: '#FF3366',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  heartIcon: {
    width: wp(13),
    height: hp(7),
    tintColor: '#FF3366',
  },
  heartCardTitle: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(3),
    color: '#FF3366',
    marginBottom: hp(1),
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.08)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  heartRefillButton: {
    width: '100%',
    height: hp(7),
    borderRadius: wp(3),
    marginTop: hp(1),
   
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  heartProgressBarWrapper: {
    width: '100%',
    height: hp(6),
    justifyContent: 'center',
    alignItems: 'center',
  },
});