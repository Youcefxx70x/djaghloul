import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { hp, wp } from '@/lib/helpers/common';
import { LeaderboardUser } from '../types';

interface PodiumSectionProps {
  top3: LeaderboardUser[];
  currentUserId: string;
}

export const PodiumSection: React.FC<PodiumSectionProps> = ({ top3, currentUserId }) => {
  return (
    <LinearGradient
      colors={['gold', 'purple', '#DB8BF8']}
      start={{ x: 1, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.podiumGradient}
    >
      <View style={styles.podiumHeader}>
        <Image
          source={require('@/assets/images/tartib.png')}
          style={styles.dailyHeaderImage}
        />
        <View style={styles.titleContainer}>
          <Text style={styles.mainTitle}>لوحة المتصدرين</Text>
          <Text style={styles.subTitle}>جد ترتيبك بين المستخدمين</Text>
        </View>
      </View>

      <View style={styles.podiumContainer}>
        {top3.map((p, index) => {
          const isCurrentUser = p.user_id === currentUserId;
          return (
            <View
              key={p.user_id || index}
              style={[
                styles.podiumStep,
                {
                  backgroundColor: index === 0 ? '#40C9FF' : index === 1 ? '#FF4D4F' : '#58CC02',
                  height: index === 0 ? hp(23) : index === 1 ? hp(18) : hp(13),
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  paddingBottom: hp(1),
                },
              ]}
            >
              <Image source={{ uri: p.profiles.avatar_url }} style={styles.avatar} />
              {isCurrentUser && (
                <View style={styles.youBadge}>
                  <Text style={styles.youBadgeText}>أنت</Text>
                </View>
              )}
              <Text style={styles.podiumUsername} numberOfLines={1} ellipsizeMode="tail">
                {p.profiles.username || p.user_name}
              </Text>
            </View>
          );
        })}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  podiumGradient: {
    borderBottomLeftRadius: wp(15),
    borderBottomRightRadius: wp(15),
    marginBottom: hp(2),
    paddingBottom: hp(2),
  },
  podiumHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginBottom: hp(2),
  },
  dailyHeaderImage: {
    resizeMode: 'contain',
    width: wp(35),
    height: hp(8),
    borderRadius: wp(25),
  },
  titleContainer: {
    paddingHorizontal: wp(2),
    flexDirection: 'column',
    alignItems: 'flex-end',
    height: hp(15),
    width: wp(50),
    justifyContent: 'center',
  },
  mainTitle: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(3.5),
    color: '#FEC701',
    textShadowColor: '#000',
    textShadowOffset: { width: wp(0.5), height: hp(0.25) },
    textShadowRadius: wp(0.5),
  },
  subTitle: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(2.2),
    color: 'white',
    textShadowColor: '#000',
    textShadowOffset: { width: wp(0.5), height: hp(0.25) },
    textShadowRadius: wp(0.5),
  },
  podiumContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingHorizontal: wp(2),
  },
  podiumStep: {
    width: wp(25),
    borderWidth: wp(0.3),
    borderRadius: wp(2),
    borderTopColor: '#FFE792',
    borderLeftColor: '#FFE792',
    borderRightColor: '#FFE792',
    marginHorizontal: wp(1),
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: hp(1),
    borderBottomColor: 'black',
    borderBottomWidth: wp(1.5),
  },
  avatar: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    position: 'absolute',
    resizeMode: 'center',
    top: -hp(2),
    backgroundColor: 'white',
  },
  youBadge: {
    backgroundColor: '#FEC701',
    paddingHorizontal: wp(2),
    paddingVertical: hp(0.3),
    borderRadius: wp(2),
  },
  youBadgeText: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(1.5),
    color: '#000',
  },
  podiumUsername: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(1.7),
    color: 'white',
    marginTop: hp(1),
    textAlign: 'center',
    maxWidth: wp(20),
    lineHeight: hp(2),
    textShadowColor: '#000',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    opacity: 0.95,
  },
});
