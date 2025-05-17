// ShopScreen.js
import React, { useContext } from 'react';
import { View, Text, StyleSheet, Image, FlatList,ScrollView } from 'react-native';

import { hp, wp } from '~/helpers/common';
import { Button } from '~/components/ui/button';
import { LinearGradient } from 'expo-linear-gradient';
import * as Progress from 'react-native-progress';

import * as Speech from 'expo-speech';
import Items from '~/components/main/shop/Items';
import useGet from '~/db/useGet';
import { getUserProgress } from '~/db/queries';
import LoadingLottie from '~/components/anim/LoadingLottie';
import { MainContext } from '~/components/context/Context';
import Loading from '~/components/anim/Loading';
const shopItems = [
  { id: '1', title: 'املئ خزلن قلوبك', subtitle: 'املئ خزان قلوبك واحصل على فرصة لعب ممتعة', icon: require('@/assets/images/heart.png') },
  { id: '2', title: 'احصل على المزيد من النقاط', subtitle: 'احصل على المزيد من النقاط وذلك بلعب المزيد', icon: require('@/assets/icons/flash.png') },
];

export default function ShopScreen() {
  
     const {data,isLoading,refetch,setRefresh}=useContext(MainContext)
 
    const [userProgress]=data

  return (
    
    <LinearGradient
      colors={['grey', 'purple',"gold", 'purple']} 
      start={{ x: 1, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ flex: 1, marginBottom: hp(2)}}
    >
      <View className="flex-1"> 
        <LinearGradient
          colors={['#58CC02', '#FFA500']} // from orange to light orange
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={{ padding: 15, paddingTop: hp(5), borderBottomLeftRadius: 40, borderBottomRightRadius: 40, }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", height: hp(20), justifyContent: "space-around" }}>
            <Image source={require('@/assets/images/treasure chest.png')} style={styles.dailyHeaderImage} >

            </Image>
            <View style={{ paddingHorizontal: hp(1), flexDirection: "column", alignItems: "flex-end", height: hp(15), width: wp(50), justifyContent: "center" }}>
              <Text style={{ fontFamily: 'Lalezar_400Regular', fontSize: 30, color: 'white' }}>المتجر</Text>
              <Text style={{ fontFamily: 'Lalezar_400Regular', fontSize: 18, color: 'white' }}>احصل على مكافآت متنوعة</Text>
            </View>
          </View>
          <LinearGradient
            colors={['black', 'purple']} // from orange to light orange
            start={{ x: 1, y: 1 }}
            end={{ x: 1, y: 0 }}
            style={{ borderRadius: 20 }}
          >
            <View style={{ height: hp(14), borderRadius: 19, justifyContent: "space-around", flexDirection: "column", }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: wp(4) }}>
                <Text style={{ textAlign: "right", fontFamily: 'Lalezar_400Regular', fontSize: 19, color: 'orange' }}>200/75</Text>
                <Text style={{ textAlign: "left", fontFamily: 'Lalezar_400Regular', fontSize: 22, color: 'white' }}>احصل على 200 نقطة </Text>
              </View>
              <View style={{ alignItems: "center" }}>
                <Progress.Bar
                  progress={0.3}
                  width={wp(80)}
                  color="#FF8C00"
                  unfilledColor="#eee"
                  height={hp(3)}
                  borderRadius={6}
                  style={{ shadowColor: 'black', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.2, shadowRadius: 1.41, elevation: 2 }}
                />
              </View>

            </View>
          </LinearGradient>
        </LinearGradient>

              <View className=" w-full px-10 mt-10">
              {userProgress&&<Items hearts={userProgress.hearts} points={userProgress.points} setRefresh={setRefresh} />}
              {isLoading&&<Loading/>}
              </View>

      </View>

  
 
    </LinearGradient>
    


  );
}



const styles = StyleSheet.create({
  screen: { backgroundColor: '#f5f5f5' },
  headerTitle: { fontFamily: 'Lalezar_400Regular', fontSize: 24, color: '#333' },

  list: { paddingHorizontal: wp(4), paddingTop: hp(2) },

  // Shop styles
  card: {
    flexDirection: 'column',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: wp(4),
    marginBottom: hp(2),
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardIcon: { width: wp(12), height: wp(12), marginRight: wp(4), },
  cardText: { flex: 1 },
  cardTitle: { fontFamily: 'Lalezar_400Regular', fontSize: 20, color: '#333', marginBottom: hp(0.5), textAlign: "right" },
  cardSubtitle: { fontSize: 14, color: '#666', textAlign: "right" },
  dailyHeaderImage: { resizeMode: 'contain', width: '35%', height: '80%', borderRadius: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
   },


});
