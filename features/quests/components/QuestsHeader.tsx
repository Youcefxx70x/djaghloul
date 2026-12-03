import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { hp, wp } from '~/lib/helpers/common';
import { POINTS_TARGET } from '../utils/constants';
import { QuestCard } from './QuestCard';

interface QuestsHeaderProps {
  dailyPoints: number;
  claimedPoints: boolean;
  pending: boolean;
  onPointsClaim: () => void;
}

export const QuestsHeader: React.FC<QuestsHeaderProps> = ({
  dailyPoints,
  claimedPoints,
  pending,
  onPointsClaim,
}) => {
  const pointsProgress = Math.min(dailyPoints / POINTS_TARGET, 1);
  const isPointsCompleted = dailyPoints >= POINTS_TARGET;
  const progressLabel = claimedPoints
    ? 'مكتمل'
    : isPointsCompleted
      ? 'اضغط للمطالبة بالنقاط'
      : `${dailyPoints}/200`;

  return (
    <LinearGradient
      colors={['#FFA500', '#FFA500']}
      start={{ x: 1, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.header}
    >
      <View style={styles.headerContent}>
        <Image
          source={require('@/assets/images/Target with money and a gold cup representing success.png')}
          style={styles.headerImage}
        />
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>المسابقات اليومية</Text>
          <Text style={styles.headerSubtitle}>احصل على مكافآت متنوعة</Text>
        </View>
      </View>

      <QuestCard
        icon={require('@/assets/icons/flash.png')}
        title="احصل على 200 نقطة"
        progress={pointsProgress}
        isCompleted={isPointsCompleted}
        isClaimed={claimedPoints}
        isDisabled={!isPointsCompleted || claimedPoints || pending}
        isButtonVisuallyDisabled={!isPointsCompleted || claimedPoints || pending}
        progressLabel={progressLabel}
        rewardPoints={50}
        onClaim={onPointsClaim}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingTop: hp(2),
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    height: hp(20),
    justifyContent: 'space-around',
  },
  headerImage: {
    resizeMode: 'contain',
    width: '35%',
    height: '80%',
    borderRadius: 100,
  },
  headerTextContainer: {
    paddingHorizontal: hp(1),
    flexDirection: 'column',
    alignItems: 'flex-end',
    height: hp(15),
    width: wp(50),
    justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: 30,
    color: 'white',
  },
  headerSubtitle: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: 18,
    color: 'white',
  },
});
