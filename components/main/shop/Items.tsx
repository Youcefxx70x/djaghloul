import { S } from '@expo/html-elements';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, Text, TouchableHighlight, TouchableOpacity, View, StyleSheet } from 'react-native';
import { refillHearts } from '~/actions/user-progress';
import { Button } from '~/components/ui/button';
import { Progress, ProgressFilledTrack } from '~/components/ui/progresss';
import { hp, wp } from '~/helpers/common';
import { POINT_TO_REFILL } from '~/lib/helpers/common';
import { supabase } from '~/lib/supabase';
import { cn } from '~/lib/utils';

type Props = {
  hearts: number;
  points: number;
  setRefresh: (b: boolean) => void;
  refetch?: (b: boolean) => void
};



const Items = ({ hearts, points, setRefresh }: Props) => {



  let missing = 5 - hearts
  const cost = Math.floor(missing * POINT_TO_REFILL)
  console.log(cost)


  const [pending, setPending] = useState(false);
  const onRefillHearts = async (cost: number) => {
    setPending(true)
    try {
      await refillHearts(cost)

    } catch (e: any) {
      throw new Error(e.message)

    } finally {
      setRefresh(true)
      setPending(false)

    }

  }

  console.log(pending || hearts === 5 || points < cost)



  return (
    <View>

      {/* Refill Hearts Section  color: '#4b5563'*/}

      <View style={styles.challengeCard} >

        <View className='flex-row items-center justify-between w-full'>
          <Image source={require('@/assets/icons/heart.png')} style={{ width: wp(13), height: hp(6), }} />
          <Text className="font-lalezar text-2xl text-[#333] text-center">املئ خزلن قلوبك </Text>
        </View>
        <Button
          variant="ghost"
          disabled={pending || hearts === 5 || points < cost}
          onPress={() => onRefillHearts(cost)}
          className='h-16 w-[100%]'
        >
          <Progress value={(hearts * 100) / 5} size="2xl" orientation="horizontal" className="h-full w-full rounded-xl border-2 border-[#CF3B3D] bg-white ">
            <ProgressFilledTrack className="bg-red-900 absolute rounded-lg z-0" />
            <View className="items-center h-full w-full  justify-center z-10">
              {hearts === 5 ? (
                <Text className='text-2xl font-lalezar text-white tracking-widest mt-3'>ممتلئ</Text>
              ) : (

                <View className="flex-row items-center justify-center h-full w-full">
                  <Image source={require('@/assets/icons/flash.png')} style={{ width: 25, height: 25 }} />
                  <Text className='text-3xl font-lalezar text-slate-700 tracking-widest mt-3'>{cost}</Text>
                </View>
              )}</View>
          </Progress>
        </Button>
      </View>


      {/* Unlimited Hearts Section */}
      <View style={styles.challengeCard} >

        <View className='flex-row items-center justify-between w-full'>
          <Image source={require('@/assets/icons/flash.png')} style={{width: wp(13), height: hp(6) }} />
          <Text className="font-lalezar text-2xl text-[#333] text-center"> احصل على المزيد من النقاط </Text>


        </View>
        <Button variant="primary"  onPress={() => { router.push("/learn") }} className='h-[hp(5)] w-[100%] mt-2'>
          <Text className='text-2xl font-lalezar text-slate-900 tracking-widest mt-3' >لعب</Text>
        </Button>
      </View>


    </View>
  );
};

export default Items;
const styles = StyleSheet.create({     
  challengeCard: {
        backgroundColor: '#E6D8A0',
        borderRadius: 12,
        padding: wp(4),
        marginBottom: hp(2),
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
})