import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ImageSourcePropType } from 'react-native';
import * as Progress from 'react-native-progress';
import { LinearGradient } from 'expo-linear-gradient';
import { hp, wp } from '~/lib/helpers/common';
import { PulseCard } from './PulseCard';
import { ShimmerEffect } from './ShimmerEffect';

interface QuestCardProps {
  icon: ImageSourcePropType;
  title: string;
  progress: number;
  isCompleted: boolean;
  isClaimed: boolean;
  isDisabled: boolean;
  isButtonVisuallyDisabled: boolean;
  progressLabel: string;
  rewardPoints: number;
  onClaim: () => void;
}

export const QuestCard: React.FC<QuestCardProps> = ({
  icon,
  title,
  progress,
  isCompleted,
  isClaimed,
  isDisabled,
  isButtonVisuallyDisabled,
  progressLabel,
  rewardPoints,
  onClaim,
}) => {
  return (
    <PulseCard style={styles.challengeCard}>
      <LinearGradient
        colors={isClaimed ? ['#90EE90', '#98FB98'] : ['#FFFFFF', '#F5F5F5']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.cardGradient}
      >
        <View style={styles.cardHeader}>
          <Image
            source={icon}
            style={[styles.cardIcon, isClaimed && { tintColor: '#228B22' }]}
          />
          <Text style={[styles.cardTitle, isClaimed && { color: '#228B22' }]}>{title}</Text>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressBarWrapper}>
            <Progress.Bar
              progress={progress}
              width={wp(80)}
              color={isCompleted ? '#58CC02' : '#FF8C00'}
              unfilledColor={isClaimed ? '#E8F5E9' : '#eee'}
              height={hp(6)}
              borderRadius={wp(3)}
              borderWidth={0}
              style={styles.progressBar}
            />

            <View style={[styles.progressBarOverlay, { width: wp(80) * progress }]}>
              <ShimmerEffect progress={progress} />
            </View>
            <View style={styles.progressTextOverlay}>
              <Text
                style={[
                  styles.progressText,
                  isCompleted && styles.completedText,
                  { color: 'white' },
                ]}
              >
                {progressLabel}
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.claimButton,
            isButtonVisuallyDisabled && styles.buttonDisabled,
            isClaimed && styles.claimedButton,
          ]}
          disabled={isDisabled}
          onPress={onClaim}
        >
          <View style={styles.claimButtonContent}>
            <Image
              source={require('@/assets/icons/flash.png')}
              style={[styles.flashIcon, isClaimed && { tintColor: '#228B22' }]}
            />
            <Text style={[styles.claimButtonText, isClaimed && { color: '#228B22' }]}>
              {isClaimed ? 'تم الاستلام اليوم' : `احصل على ${rewardPoints} نقطة`}
            </Text>
          </View>
        </TouchableOpacity>
      </LinearGradient>
    </PulseCard>
  );
};

const styles = StyleSheet.create({
  challengeCard: {
    alignSelf: 'center',
    width: '92%',
    borderRadius: wp(4),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(0.5) },
    shadowOpacity: 0.1,
    shadowRadius: wp(2),
    elevation: 4,
    overflow: 'hidden',
    marginBottom: hp(2),
  },
  cardGradient: {
    padding: wp(4),
    borderRadius: wp(4),
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: hp(1),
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
    color: '#FF8C00',
    textAlign: 'right',
    flex: 1,
    marginRight: wp(3),
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: hp(1),
    position: 'relative',
    width: '100%',
    justifyContent: 'center',
  },
  progressBarWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: wp(3),
  },
  progressBar: {
    marginBottom: hp(1),
    zIndex: 0,
  },
  progressBarOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
    zIndex: 1,
  },
  progressTextOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressText: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(2.2),
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  completedText: {
    color: 'white',
  },
  claimButton: {
    height: hp(6),
    backgroundColor: '#58CC02',
    borderRadius: wp(3),
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  claimButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flashIcon: {
    width: wp(6),
    height: wp(6),
    marginRight: wp(2),
    tintColor: 'white',
  },
  claimButtonText: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(2.4),
    color: 'white',
    textAlign: 'center',
  },
  claimedButton: {
    backgroundColor: '#90EE90',
  },
});
