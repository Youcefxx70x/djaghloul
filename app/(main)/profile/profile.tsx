import React, { useContext, useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, StatusBar } from "react-native";
import { AntDesign, Feather, MaterialIcons } from "@expo/vector-icons";
import { Button } from "~/components/ui/button";
import { wp, hp } from "@/helpers/common";
import MainContainer from '~/components/main/MainContainer';
import { useRouter } from "expo-router";
import AppDrawer from "~/components/AppDrawer";
import HeaderBar from "~/components/HeaderBar";
import { useEffect } from "react";
import { supabase } from "~/lib/supabase"; // Adjust path if needed
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import { getUserProgress } from '~/db/queries';
import useGet from '~/db/useGet';
import { getProfileStats } from '~/db/queries' 
import { AuthContext } from "~/components/guard/SessionProvider";
import LoadingLottie from "~/components/anim/LoadingLottie";
import { MainContext } from "~/components/context/Context";


const ProfileScreen: React.FC = () => {
  const router = useRouter();
  const [showDrawer, setShowDrawer] = useState(false);
  //const [username, setUsername] = useState('');
  //const [stats, setStats] = useState<any>(null);
  //const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [year, setYear] = useState<string | null>(null);
  //const [selectedYear, setSelectedYear] = useState<number | null>(null);
 //const { data, isLoading: loadingProgress } = useGet([getUserProgress]);
  //const userProgress = data?.[0];

  // Fetch profile, year, and stats in one function
  const { session, finalizedOnboarding, loading, setSession,profile } = useContext(AuthContext)
  const {data,isLoading,refetch}=useContext(MainContext)


  if(loading || isLoading){
    return(<LoadingLottie/>)
  }
  const userProgress=data[0]
  const stats=data[7]
  const selectedYear=profile.selected_year
  const username=profile.username
  const avatarUrl=profile.avatar_url


  console.warn(userProgress)

  
  //setAvatarUrl(profile.avatar_url);
  //setUsername(profile.username);
  //setSelectedYear(profile.selected_year);
  //setStats(userStats);
   useEffect(()=>{
      const fetch=async()=>{
        if (profile.selected_year) {
          const { data: yearData, error: yearError } = await supabase
            .from('years')
            .select('name')
            .eq('id', profile.selected_year)
            .single();
          if (yearError) console.error('Error fetching year name:', yearError);
          else setYear(yearData.name);
        }

      }

      fetch()
      


   },[profile]) 


  





  return (
    <>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <MainContainer>
        {/* Top Bar */}
        <HeaderBar
          first={<TouchableOpacity onPress={() => router.back()}>
            <AntDesign name="arrowleft" size={24} color="black" />
          </TouchableOpacity>}
          middle={<Text className='font-lalezar text-3xl text-[#333] '>PROFILE</Text>}
          last={<TouchableOpacity onPress={() => setShowDrawer(true)} >
            <Feather name="menu" size={24} color="black" />
          </TouchableOpacity>}
        />

        {/* Drawer */}
        <AppDrawer isOpen={showDrawer} onClose={() => setShowDrawer(false)} />

        {/* Profile Section */}
        <View style={styles.profileSection}>
          {avatarUrl ? (
            <Image source={{ uri: avatarUrl }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatarImage, { backgroundColor: "#ccc" }]}/>)}
          <TouchableOpacity style={styles.editIcon} onPress={() => router.push("../profile/editprofile")}>
            <Feather name="edit" size={16} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.name}>{username ?? ".."}</Text>
          <Text style={styles.yearstyle}>{year ?? ".."}</Text>
          <View style={styles.actionButtons}>
            <Button variant="primaryOutline" size="2xl" onPress={() => router.push("/profile/editprofile")} style={{ width: wp(35), height: hp(5) }}>
              EDIT PROFILE
            </Button>
          </View>
        </View>

        {/* Your Statistics */}
        <View style={styles.statisticsSection}>
          <View style={styles.statisticsHeader}>
            <Text style={styles.statisticsTitle}>YOUR STATISTICS</Text>
            <MaterialIcons name="bar-chart" size={22} color="#007bff" />
          </View>
          <View style={styles.statsGrid}><View style={styles.statsGrid}>
            {/* Stat 1 */}
            <View style={styles.statItem}>
              <Image
                source={require("@/assets/images/fire.png")}
                style={styles.statIcon}
              />
              <View style={styles.stateText}>
                <Text style={styles.statNumber}>{stats?.completedChallenges ?? ".."}</Text>
                <Text style={styles.statLabel}>Challenges</Text>
              </View>
            </View>

            {/* Stat 2 */}
            <View style={styles.statItem}>
              <Image
                source={require("@/assets/images/calendar.png")}
                style={styles.statIcon}
              />
              <View style={styles.stateText}>
                <Text style={styles.statNumber}>{stats?.completedLessons ?? ".."}</Text>
                <Text style={styles.statLabel}>Lessons passed</Text>
              </View>
            </View>

            {/* Stat 3 */}
            <View style={styles.statItem}>
              <Image
                source={require("@/assets/icons/flash.png")}
                style={styles.statIcon}
              />
              <View style={styles.stateText}>
                <Text style={styles.statNumber}>{userProgress?.points ?? ".."}</Text>
                <Text style={styles.statLabel}>Diamonds</Text>
              </View>
            </View>

            {/* Stat 4 */}
            <View style={styles.statItem}>
              <Image
                source={require("@/assets/icons/heart.png")}
                style={styles.statIcon}
              />
              <View style={styles.stateText}>
                <Text style={styles.statNumber}>{userProgress?.hearts ?? ".."}</Text>
                <Text style={styles.statLabel}>Lifetime</Text>
              </View>
            </View>

            {/* Stat 5 */}
            

            
          </View>
            <View style={styles.contactbutton}>

            </View>

          </View>
        </View>
      </MainContainer>
    </>
  );
};

export default ProfileScreen;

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
    borderColor: "#00BFFF",
  },
  iconWrapper: {
    width: 24,
    marginRight: wp(3),
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: hp(5),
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
  },
  yearstyle:{
    fontSize: 16,
    marginTop: hp(1),
    color: 'green',
    fontFamily: "Lalezar_400Regular",
  },
  
  statisticsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },

  statItem: {
    padding: 10,
    width: "45%",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingVertical: hp(2),
    alignItems: "center",
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#e0e0e0",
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
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column"
  },
  statNumber: {
    fontSize: 26,
    color: "#333",
    fontFamily: "Lalezar_400Regular",


  },
  statLabel: {
    fontSize: 14,
    color: "#777",
    textAlign: "center",
    fontFamily: "Lalezar_400Regular",
  },
  contactbutton: {
    marginTop: hp(4),
    marginBottom: hp(2),
    alignItems: "center",
    justifyContent: "center",
  },
});



/*useFocusEffect(
    useCallback(() => {
      const fetchProfileAndStats = async () => {
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user) {
          console.error("No user found:", userError);
          return;
        }

        // Fetch profile
        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select("avatar_url, username, selected_year")
          .eq("id", user.id)
          .single();
        if (profileError) {
          console.error("Error fetching profile:", profileError);
          return;
        }

        setAvatarUrl(profile.avatar_url);
        setUsername(profile.username);
        setSelectedYear(profile.selected_year);

        // Fetch year name
        if (profile.selected_year) {
          const { data: yearData, error: yearError } = await supabase
            .from('years')
            .select('name')
            .eq('id', profile.selected_year)
            .single();
          if (yearError) console.error('Error fetching year name:', yearError);
          else setYear(yearData.name);
        }

        // Fetch stats
        const profileStats = await getProfileStats();
        setStats(profileStats);
      };

      fetchProfileAndStats();
    }, [])
  );*/