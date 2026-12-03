import React, { useContext, useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { hp, wp } from '~/lib/helpers/common';
import { MainContext } from '~/providers/MainContextProvider';
import { upserPoints } from '~/actions/upsertChallengeProgress';
import CustomAlert from '~/components/common/CustomAlert';
import { QuestCard } from '../components/QuestCard';
import { QuestsHeader } from '../components/QuestsHeader';
import {
  CLAIM_KEY_10,
  CLAIM_KEY_30,
  CLAIM_KEY_PERFECT,
  CLAIM_KEY_POINTS,
  DAILY_CHALLENGES,
  DailyChallenge,
  PERFECT_LESSONS_KEY,
  POINTS_TARGET,
} from '../utils/constants';

export default function QuestsPage() {
  const { questCounter, refetch, dailyPoints, setDailyPoints } = useContext(MainContext);
  const [claimed10, setClaimed10] = useState(false);
  const [claimed30, setClaimed30] = useState(false);
  const [claimedPerfectLessons, setClaimedPerfectLessons] = useState(false);
  const [claimedPoints, setClaimedPoints] = useState(false);
  const [pending, setPending] = useState(false);
  const [perfectLessons, setPerfectLessons] = useState(0);
  const [showAlert, setShowAlert] = useState(false);
  const [alertPoints, setAlertPoints] = useState(0);

  useEffect(() => {
    const loadDailyData = async () => {
      const today = new Date().toDateString();
      const lastDate = await AsyncStorage.getItem('last_points_date');

      const [savedPerfectClaim, savedPointsClaim, savedPerfectLessons, saved10, saved30] =
        await Promise.all([
          AsyncStorage.getItem(CLAIM_KEY_PERFECT),
          AsyncStorage.getItem(CLAIM_KEY_POINTS),
          AsyncStorage.getItem(PERFECT_LESSONS_KEY),
          AsyncStorage.getItem(CLAIM_KEY_10),
          AsyncStorage.getItem(CLAIM_KEY_30),
        ]);

      if (lastDate !== today) {
        const resetValues: [string, string][] = [
          ['last_points_date', today],
          [CLAIM_KEY_PERFECT, ''],
          [CLAIM_KEY_POINTS, ''],
          [PERFECT_LESSONS_KEY, '0'],
          [CLAIM_KEY_10, ''],
          [CLAIM_KEY_30, ''],
        ];

        await AsyncStorage.multiSet(resetValues);

        setClaimedPerfectLessons(false);
        setClaimedPoints(false);
        setPerfectLessons(0);
        setClaimed10(false);
        setClaimed30(false);
      } else {
        setClaimedPerfectLessons(savedPerfectClaim === today);
        setClaimedPoints(savedPointsClaim === today);
        setPerfectLessons(Number(savedPerfectLessons || '0'));
        setClaimed10(saved10 === today);
        setClaimed30(saved30 === today);
      }
    };

    loadDailyData();
  }, []);

  const handleClaim = async (
    type: 'minutes' | 'perfect',
    required: number,
    points: number,
    claimKey: string,
    setClaimed: (b: boolean) => void
  ) => {
    let canClaim = false;

    if (type === 'minutes') {
      const minutes = Math.floor(questCounter);
      canClaim = minutes >= required;
    } else if (type === 'perfect') {
      const savedPerfectLessons = await AsyncStorage.getItem(PERFECT_LESSONS_KEY);
      const perfectLessonsCount = Number(savedPerfectLessons || '0');
      canClaim = perfectLessonsCount >= required;

      const today = new Date().toDateString();
      const savedClaim = await AsyncStorage.getItem(claimKey);
      if (savedClaim === today) {
        return;
      }
    }

    if (!canClaim) return;

    setPending(true);
    try {
      await upserPoints(points);
      const today = new Date().toDateString();
      await AsyncStorage.setItem(claimKey, today);
      setClaimed(true);
      await setDailyPoints(dailyPoints + points);
      setAlertPoints(points);
      setShowAlert(true);
    } catch (e) {
      console.error(e);
    } finally {
      await refetch();
      setPending(false);
    }
  };

  const handlePointsClaim = async () => {
    if (dailyPoints < POINTS_TARGET || claimedPoints || pending) return;

    setPending(true);
    try {
      await upserPoints(50);
      await AsyncStorage.setItem(CLAIM_KEY_POINTS, new Date().toDateString());
      setClaimedPoints(true);
      await setDailyPoints(dailyPoints + 50);
      setAlertPoints(50);
      setShowAlert(true);
    } catch (e) {
      console.error(e);
    } finally {
      await refetch();
      setPending(false);
    }
  };

  const renderChallenge = ({ item }: { item: DailyChallenge }) => {
    const minutes = Math.floor(questCounter);
    let progress = 0;
    let isCompleted = false;
    let isClaimed = false;

    switch (item.id) {
      case '2':
        progress = Math.min(questCounter / 10, 1);
        isCompleted = minutes >= 10;
        isClaimed = claimed10;
        break;
      case '4':
        progress = Math.min(questCounter / 30, 1);
        isCompleted = minutes >= 30;
        isClaimed = claimed30;
        break;
      case '3':
        progress = Math.min(perfectLessons / 3, 1);
        isCompleted = perfectLessons >= 3;
        isClaimed = claimedPerfectLessons;
        break;
    }

    const progressLabel = isCompleted
      ? 'مكتمل'
      : item.id === '3'
        ? `${perfectLessons}/3 دروس`
        : `${minutes}/${item.id === '2' ? '10' : '30'} دقائق`;

    return (
      <QuestCard
        icon={item.icon}
        title={item.title}
        progress={progress}
        isCompleted={isCompleted}
        isClaimed={isClaimed}
        isDisabled={!isCompleted || isClaimed || pending}
        isButtonVisuallyDisabled={!isCompleted}
        progressLabel={progressLabel}
        rewardPoints={item.points}
        onClaim={() =>
          handleClaim(
            item.id === '3' ? 'perfect' : 'minutes',
            item.id === '2' ? 10 : item.id === '4' ? 30 : 3,
            item.points,
            item.id === '2' ? CLAIM_KEY_10 : item.id === '4' ? CLAIM_KEY_30 : CLAIM_KEY_PERFECT,
            item.id === '2' ? setClaimed10 : item.id === '4' ? setClaimed30 : setClaimedPerfectLessons
          )
        }
      />
    );
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <QuestsHeader
          dailyPoints={dailyPoints}
          claimedPoints={claimedPoints}
          pending={pending}
          onPointsClaim={handlePointsClaim}
        />

        <View style={styles.challengesList}>
          <FlatList
            data={DAILY_CHALLENGES}
            renderItem={renderChallenge}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        </View>

        <CustomAlert
          visible={showAlert}
          points={alertPoints}
          onClose={() => setShowAlert(false)}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  challengesList: {
    flex: 1,
    paddingHorizontal: wp(1),
  },
  listContent: {
    paddingVertical: hp(2),
    paddingBottom: hp(10),
  },
});
