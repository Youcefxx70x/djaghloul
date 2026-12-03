import React, { useContext, useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { hp, wp } from '@/lib/helpers/common';
import { MainContext } from '~/providers/MainContextProvider';
import LoadingLottie from '~/components/common/anim/LoadingLottie';
import { Button } from '~/components/ui/button';
import { supabase } from '~/lib/supabase';
import { LeaderboardUser, RankingItem } from '../types';
import { PodiumSection } from '../components/PodiumSection';
import { RankRowItem } from '../components/RankRowItem';

export default function LeaderboardPage() {
  const { data, isLoading, refetch } = useContext(MainContext);
  const [userId, setUserId] = useState<string | null>(null);
  const flatListRef = useRef<FlatList>(null);
  const userItemIndex = useRef<number>(-1);

  useEffect(() => {
    const getCurrentUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setUserId(session?.user?.id || null);
    };
    getCurrentUser();
  }, []);

  useEffect(() => {
    if (userItemIndex.current > 4 && flatListRef.current) {
      setTimeout(() => {
        flatListRef.current?.scrollToIndex({
          index: userItemIndex.current,
          animated: true,
          viewPosition: 0.5,
        });
      }, 500);
    }
  }, [data]);

  if (!data || isLoading || !userId) {
    return <LoadingLottie />;
  }

  if (!data[6]) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-lg font-bold">No data available</Text>
        <Button onPress={refetch}>Refresh</Button>
      </View>
    );
  }

  const { topUsers } = data[6];
  const currentUser = [data[6].user, data[6].userRank];
  const top3: LeaderboardUser[] = topUsers.length >= 3 ? topUsers.slice(0, 3) : topUsers;

  const isUserInTop5 = topUsers.some((user: LeaderboardUser) => user.user_id === userId);
  let listData: RankingItem[] = topUsers.map((user: LeaderboardUser, index: number) => ({
    type: user.user_id === userId ? 'user' : 'regular',
    data: user,
    rank: index + 1,
    isCurrentUser: user.user_id === userId,
  }));

  if (!isUserInTop5 && currentUser[0]) {
    listData = [
      ...listData,
      { type: 'separator', data: null as any, rank: 0, isCurrentUser: false },
      {
        type: 'user',
        data: currentUser[0],
        rank: currentUser[1],
        isCurrentUser: true,
      },
    ];
    userItemIndex.current = listData.length - 1;
  } else {
    userItemIndex.current = listData.findIndex((item) => item.data.user_id === userId);
  }

  const handleScrollToIndexFailed = (info: {
    index: number;
    highestMeasuredFrameIndex: number;
    averageItemLength: number;
  }) => {
    setTimeout(() => {
      flatListRef.current?.scrollToIndex({
        index: info.index,
        animated: true,
        viewPosition: 0.5,
      });
    }, 500);
  };

  return (
    <LinearGradient
      colors={['white', 'white', 'white', '#FEC701']}
      start={{ x: 1, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={styles.container}>
        <PodiumSection top3={top3} currentUserId={userId} />

        <View style={styles.listContainer}>
          <FlatList
            ref={flatListRef}
            data={listData}
            renderItem={({ item }) => <RankRowItem item={item} currentUserId={userId} />}
            keyExtractor={(item, index) => `${item.type}-${index}`}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            onScrollToIndexFailed={handleScrollToIndexFailed}
          />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: wp(3),
    paddingBottom: hp(8),
  },
  listContent: {
    paddingBottom: hp(2),
    gap: hp(0.5),
  },
});
