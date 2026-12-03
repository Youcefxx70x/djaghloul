import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { hp, wp } from '@/lib/helpers/common';
import { AnimatedRankRow } from './AnimatedRankRow';
import { RANK_MEDALS, RankingItem } from '../types';

interface RankRowItemProps {
  item: RankingItem;
  currentUserId: string;
}

export const RankRowItem: React.FC<RankRowItemProps> = ({ item, currentUserId }) => {
  if (item.type === 'separator') {
    return (
      <View style={styles.separator}>
        <View style={styles.separatorLine} />
        <View style={styles.separatorDots}>
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
        <View style={styles.separatorLine} />
      </View>
    );
  }

  const isTop3 = item.rank <= 3;
  const isCurrentUser = item.data.user_id === currentUserId;

  return (
    <AnimatedRankRow isCurrentUser={isCurrentUser}>
      <View style={styles.rankIndicator}>
        <Text
          style={[
            styles.rankText,
            isTop3 ? styles.topThreeText : styles.normalRankText,
            isCurrentUser && styles.currentUserText,
          ]}
        >
          {item.rank <= 5 ? RANK_MEDALS[item.rank - 1] : item.rank}
        </Text>
      </View>

      <View style={styles.userInfo}>
        <Image
          source={{ uri: item.data.profiles.avatar_url }}
          style={[styles.smallAvatar, isCurrentUser && styles.currentUserAvatar]}
        />
        <Text
          style={[
            styles.username,
            isTop3 ? styles.topThreeText : styles.normalRankText,
            isCurrentUser && styles.currentUserText,
          ]}
        >
          {item.data.profiles.username || item.data.user_name}
        </Text>
        {isCurrentUser && (
          <View style={styles.youBadge}>
            <Text style={styles.youBadgeText}>أنت</Text>
          </View>
        )}
      </View>

      <View style={styles.pointsContainer}>
        <Text style={[styles.pointsText, isCurrentUser && styles.currentUserPoints]}>
          {item.data.points}
        </Text>
      </View>
    </AnimatedRankRow>
  );
};

const styles = StyleSheet.create({
  rankIndicator: {
    width: '15%',
    alignItems: 'center',
  },
  rankText: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(2.5),
  },
  topThreeText: {
    color: 'black',
  },
  normalRankText: {
    color: '#333',
  },
  userInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(2),
  },
  smallAvatar: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    marginRight: wp(2),
    backgroundColor: 'white',
  },
  username: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(2.2),
    color: '#333',
    flex: 1,
  },
  pointsContainer: {
    width: '25%',
    alignItems: 'center',
  },
  pointsText: {
    fontSize: hp(2.5),
    color: 'black',
    textShadowColor: 'green',
    textShadowOffset: { width: wp(0.25), height: hp(0.12) },
    textShadowRadius: wp(0.25),
    fontFamily: 'Lalezar_400Regular',
  },
  youBadge: {
    backgroundColor: '#FEC701',
    paddingHorizontal: wp(2),
    paddingVertical: hp(0.3),
    borderRadius: wp(2),
    marginLeft: wp(2),
  },
  youBadgeText: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(1.5),
    color: '#000',
  },
  separator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(2),
    width: '100%',
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  separatorDots: {
    flexDirection: 'row',
    paddingHorizontal: wp(2),
  },
  dot: {
    width: wp(1.5),
    height: wp(1.5),
    borderRadius: wp(0.75),
    backgroundColor: '#9CA3AF',
    marginHorizontal: wp(0.5),
  },
  currentUserText: {
    color: '#166534',
    fontWeight: 'bold',
  },
  currentUserAvatar: {
    borderWidth: 2,
    borderColor: '#22C55E',
  },
  currentUserPoints: {
    color: '#166534',
    fontSize: hp(2.8),
    textShadowColor: '#22C55E',
    textShadowOffset: { width: wp(0.25), height: hp(0.12) },
    textShadowRadius: wp(0.5),
  },
});
