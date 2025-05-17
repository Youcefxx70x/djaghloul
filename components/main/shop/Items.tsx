import React, { useEffect, useState } from 'react';
import { Image, ScrollView, Text, TouchableHighlight, TouchableOpacity, View } from 'react-native';
import { refillHearts } from '~/actions/user-progress';
import { Button } from '~/components/ui/button';
import { Progress, ProgressFilledTrack } from '~/components/ui/progresss';
import { POINT_TO_REFILL } from '~/lib/helpers/common';
import { supabase } from '~/lib/supabase';
import { cn } from '~/lib/utils';

type Props = {
  hearts: number;
  points: number;
  setRefresh:(b:boolean)=>void;
  refetch?:(b:boolean)=>void
};



const Items = ({ hearts, points,setRefresh }: Props) => {

  

  let missing=5-hearts
  const cost=Math.floor(missing*POINT_TO_REFILL)
  console.log(cost)


  const [pending, setPending] = useState(false);
  const onRefillHearts=async (cost:number)=>{
    setPending(true)
    try{
        await refillHearts(cost)
        
    }catch(e:any){
      throw new Error(e.message)

    }finally{
      setRefresh(true)
      setPending(false)
      
    }
    
  }



  

  return (
    <View >
      {/* Refill Hearts Section  color: '#4b5563'*/}
      <View className="flex-row items-center p-5 gap-10 mt-10 bg-white opacity-85 rounded-lg" >
        <Image source={require('@/assets/icons/heart.png')} style={{ width: 80, height: 80 }} />
        <View style={{ flex: 1 }}>
          <Text className="font-lalezar text-2xl text-[#4b5563] text-center">Refill Hearts {missing}:</Text>
          <Button
            variant="ghost"
            disabled={pending || hearts === 5 || points < cost}
            onPress={()=>onRefillHearts(cost)}
            className='h-16'
          >
                <Progress value={(hearts*100)/5} size="2xl" orientation="horizontal" className="h-full w-full rounded-xl">
                        <ProgressFilledTrack className="bg-lime-500 absolute rounded-2xl z-0" />
                          <View className="items-center h-full w-full  justify-center z-10">
                          {hearts === 5 ? (
                            <Text className='text-3xl font-lalezar text-slate-700 tracking-widest mt-3'>full</Text>
                          ) : (
                            
                            <View className="flex-row items-center justify-center h-full w-full">
                              <Image source={require('@/assets/icons/flash.png')} style={{ width: 25, height: 25 }}  />
                              <Text className='text-3xl font-lalezar text-slate-700 tracking-widest mt-3'>{cost}</Text>
                            </View>
                          )}</View>
             </Progress>
          </Button>
        </View>
      </View>

      {/* Unlimited Hearts Section */}
      <View className="flex-row items-center p-5 gap-10 mt-10 bg-white opacity-85 rounded-lg" >
        <Image source={require('@/assets/icons/unlimited.png')} style={{ width: 80, height: 80 }} />
        <View style={{ flex: 1 }}>
          <Text className="font-lalezar text-2xl text-[#4b5563] text-center">Unlimited Hearts:</Text>
          <Button variant="primary" disabled onPress={() => {}}>
            <Text className='text-3xl font-lalezar text-slate-100 tracking-widest'>upgrade</Text>
          </Button>
        </View>
      </View>


    </View>
  );
};

export default Items;