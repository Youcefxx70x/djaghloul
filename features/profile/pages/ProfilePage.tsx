import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, StatusBar } from 'react-native';
import { AntDesign, Feather, MaterialIcons } from '@expo/vector-icons';
import { Button } from '~/components/ui/button';
import { wp, hp } from '@/lib/helpers/common';
import MainContainer from '~/components/common/MainContainer';
import { useRouter } from 'expo-router';
import AppDrawer from '@/features/profile/dialogs/AppDrawer';
import HeaderBar from '~/components/common/HeaderBar';
import { supabase } from '~/lib/supabase';
import { AuthContext } from '~/providers/SessionProvider';
import LoadingLottie from '~/components/common/anim/LoadingLottie';
import { MainContext } from '~/providers/MainContextProvider';
import LottieView from 'lottie-react-native';

const ProfilePage: React.FC = () => {
  const router = useRouter();
  const { profile } = useContext(AuthContext);
  const { data, isLoading } = useContext(MainContext);
  const [showDrawer, setShowDrawer] = useState(false);
  const [year, setYear] = useState<string | null>(null);

  useEffect(() => {
    const fetchYear = async () => {
      if (profile?.selected_year) {
        const { data: yearData, error: yearError } = await supabase
          .from('years')
          .select('name')
          .eq('id', profile.selected_year)
          .single();
        if (yearError) {
          console.error('Error fetching year name:', yearError);
        } else {
          setYear(yearData.name);
        }
      }
    };
    fetchYear();
  }, [profile]);

  if (!profile || !data || isLoading) {
    return <LoadingLottie />;
  }

  const userProgress = data[0];
  const stats = data[7];
  const username = profile?.username;
  const avatarUrl = profile?.avatar_url;

  return (
    <>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <MainContainer>
        <HeaderBar
          first={
            <TouchableOpacity onPress={() => router.back()} style={{ padding: 12 }}>
              <AntDesign name="arrowleft" size={24} color="black" />
            </TouchableOpacity>
          }
          middle={<Text className='font-lalezar text-3xl text-[#333] '>الحساب</Text>}
          last={
            <TouchableOpacity
              onPress={() => setShowDrawer(true)}
              style={{ padding: 12, borderColor: '#00BFFF', borderRadius: 50, backgroundColor: '#fff' }}
            >
              <Feather name="menu" size={24} color="black" />
            </TouchableOpacity>
          }
        />

        <AppDrawer isOpen={showDrawer} onClose={() => setShowDrawer(false)} />

        <View style={styles.profileSection}>
          {avatarUrl ? (
            <Image source={{ uri: avatarUrl }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatarImage, { backgroundColor: '#ccc' }]} />
          )}
          <TouchableOpacity style={styles.editIcon} onPress={() => router.push('../profile/editprofile')}>
            <Feather name="edit" size={16} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.name}>{username ?? '..'}</Text>
          <Text style={styles.yearstyle}>{year ?? '..'}</Text>

          <View style={styles.actionButtons}>
            <Button
              variant="primaryOutline"
              size="2xl"
              onPress={() => router.push('/profile/editprofile')}
              style={{ width: wp(35), height: hp(5) }}
            >
              تعديل الحساب
            </Button>
          </View>
        </View>

        <View style={styles.statisticsSection}>
          <View style={styles.statisticsHeader}>
            <MaterialIcons name="bar-chart" size={22} color="#007bff" />
            <Text style={styles.statisticsTitle}>احصائياتك</Text>
          </View>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Image source={require('@/assets/images/fire.png')} style={styles.statIcon} />
              <View style={styles.stateText}>
                <Text style={styles.statNumber}>{stats?.completedChallenges ?? '..'}</Text>
                <Text style={styles.statLabel}>التحديات</Text>
              </View>
            </View>

            <View style={styles.statItem}>
              <Image source={require('@/assets/images/calendar.png')} style={styles.statIcon} />
              <View style={styles.stateText}>
                <Text style={styles.statNumber}>{stats?.completedLessons ?? '..'}</Text>
                <Text style={styles.statLabel}>الدروس المكتملة </Text>
              </View>
            </View>

            <View style={styles.statItem}>
              <Image source={require('@/assets/icons/flash.png')} style={styles.statIcon} />
              <View style={styles.stateText}>
                <Text style={styles.statNumber}>{userProgress?.points ?? '..'}</Text>
                <Text style={styles.statLabel}>النقاط</Text>
              </View>
            </View>

            <View style={styles.statItem}>
              <Image source={require('@/assets/icons/heart.png')} style={styles.statIcon} />
              <View style={styles.stateText}>
                <Text style={styles.statNumber}>{userProgress?.hearts ?? '..'}</Text>
                <Text style={styles.statLabel}>القلوب</Text>
              </View>
            </View>
          </View>
        </View>

        <LottieView
          source={require('@/assets/lotties/statistics.json')}
          autoPlay
          loop
          style={{ width: wp(60), height: hp(25), position: 'absolute', bottom: -hp(5), alignSelf: 'center' }}
        />
      </MainContainer>
    </>
  );
};

export default ProfilePage;

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: hp(2),
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(2),
    borderBottomColor: '#e0e0e0',
    borderBottomWidth: 1,
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#00BFFF',
  },
  iconWrapper: {
    width: 24,
    marginRight: wp(3),
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: hp(5),
  },
  lottie: {
    width: wp(50),
    height: hp(25),
    borderColor: 'black',
    alignSelf: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#00BFFF',
  },
  editIcon: {
    position: 'absolute',
    right: wp(32),
    top: hp(1),
    backgroundColor: '#00BFFF',
    borderRadius: 12,
    padding: 4,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: hp(1),
  },
  joinedText: {
    fontSize: 14,
    color: '#777',
    marginTop: 4,
  },
  actionButtons: {
    marginTop: hp(2),
  },
  statisticsSection: {
    marginTop: hp(2),
    paddingHorizontal: wp(5),
  },
  statisticsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(2),
    paddingHorizontal: wp(3),
  },
  yearstyle: {
    fontSize: 16,
    marginTop: hp(1),
    color: 'green',
    fontFamily: 'Lalezar_400Regular',
  },
  statisticsTitle: {
    fontSize: 18,
    color: '#333',
    fontFamily: 'Lalezar_400Regular',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  statItem: {
    padding: 10,
    width: '45%',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: hp(2),
    alignItems: 'center',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statIcon: {
    width: 40,
    height: 40,
  },
  stateText: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
  },
  statNumber: {
    fontSize: 26,
    color: '#333',
    fontFamily: 'Lalezar_400Regular',
  },
  statLabel: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    fontFamily: 'Lalezar_400Regular',
  },
  contactbutton: {
    marginTop: hp(4),
    marginBottom: hp(2),
    alignItems: 'center',
    justifyContent: 'center',
  },
  yearLoadingContainer: {
    marginTop: hp(1),
    height: hp(3),
    justifyContent: 'center',
    alignItems: 'center',
  },
});
