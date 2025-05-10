import React, { useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, StatusBar } from "react-native";
import { AntDesign, Feather, MaterialIcons } from "@expo/vector-icons";
import { Button } from "~/components/ui/button";
import { wp, hp } from "../../helpers/common";
import MainContainer from '~/components/main/MainContainer';
import { useRouter } from "expo-router";
import AppDrawer from "~/components/AppDrawer";
import HeaderBar from "~/components/HeaderBar";

const ProfileScreen: React.FC = () => {
  const router = useRouter();
  const [showDrawer, setShowDrawer] = useState(false);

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
          <Image source={require("@/assets/images/garcon.png")} style={styles.avatar} />
          <TouchableOpacity style={styles.editIcon} onPress={() => router.push("../profile/editprofile")}>
            <Feather name="edit" size={16} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.name}>Name</Text>
          <Text style={styles.joinedText}>Joined since 22 June 2025</Text>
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
            <Text style={styles.statNumber}>127</Text>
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
              <Text style={styles.statNumber}>30</Text>
              <Text style={styles.statLabel}>Lessons passed</Text>
            </View>
          </View>

          {/* Stat 3 */}
          <View style={styles.statItem}>
            <Image
              source={require("@/assets/images/diamond 2.png")}
              style={styles.statIcon}
            />
            <View style={styles.stateText}>
            <Text style={styles.statNumber}>5000</Text>
            <Text style={styles.statLabel}>Diamonds</Text>
            </View>
          </View>

          {/* Stat 4 */}
          <View style={styles.statItem}>
            <Image
              source={require("@/assets/images/heart.png")}
              style={styles.statIcon}
            />
            <View style={styles.stateText}>
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>Lifetime</Text>
            </View>
          </View>

          {/* Stat 5 */}
          <View style={styles.statItem}>
            <Image
              source={require("@/assets/images/target.png")}
              style={styles.statIcon}
            />
            <View style={styles.stateText}>
            <Text style={styles.statNumber}>120</Text>
            <Text style={styles.statLabel}>Correct answer</Text>
            </View>
          </View>

          {/* Stat 6 */}
          <View style={styles.statItem}>
            <Image
              source={require("@/assets/images/Medal.png")}
              style={styles.statIcon}
            />
            <View style={styles.stateText}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Medal</Text>
            </View>
          </View>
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
  },
  statisticsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(2),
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
    width: "47%",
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
    marginBottom: 6,
  },
    stateText: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        flexDirection:"column"
    },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    
  },
  statLabel: {
    fontSize: 14,
    color: "#777",
    marginTop: 2,
    textAlign: "center",
    fontFamily:"Lalezar_400Regular"  ,
  },
    contactbutton: {
        marginTop: hp(4),
        marginBottom: hp(2),
        alignItems: "center",
        justifyContent: "center",
    },
});
