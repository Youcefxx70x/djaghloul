import React, { useState } from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { Grid, GridItem } from '~/components/ui/grid';
import SnailComponent from './SnailComponent'
import { cn } from '~/lib/utils';
import { Button } from '~/components/ui/button';
import * as Speech from 'expo-speech';

type Props = {
  challenge: {
    id: number;
    question: string;
    imageUrl?: any;
    challenge_options: { id: number; text: string; correct: boolean }[];
  };
  onAnswer: (isCorrect: boolean, challengeId: number) => void;
  checkBtnDisplay:boolean
};




const SelectChallenge = ({ challenge, onAnswer,checkBtnDisplay }: Props) => {
  const gridClass:string=challenge.challenge_options.length===2?"col-span-8":"col-span-4"
  const [selected,setSelected]=useState<number|null>(null)
  
  const textStyle=(bol:boolean)=>{
    return bol?"text-slate-500":"text-[#676767] "
  }

  const gridStyle=(bol:boolean)=>{
    return bol?"border-4 border-orange-300 rounded-2xl":"border-[#D9D9D9] border-b-4"
  }

  const pressStyle=(bol:boolean)=>{
    return bol?"bg-yellow-300":"bg-white "
  }

   const speak = (opt:string) => {
      const thingToSay = '1';
      Speech.speak( opt,{language:"ar",pitch: 1.2, rate: 0.9,});
      
    };

  return (
  <View className="flex-1 px-6 bg-white ">
    <View className="self-start items-center w-full">
      <Text className="text-3xl font-lalezar text-[#626262] text-center">Select the correct answer!</Text>
    </View>

    <View className="flex-1 items-center justify-center gap-2">
      <View>
    
      {challenge.imageUrl ? (
        
        <Image
          source={challenge.imageUrl}
          className="w-[250px] h-[240px] mb-8 rounded-lg shadow-2xl mx-auto mt-4"
          resizeMode="contain"
        />
      ) : null}
      <Text className="text-2xl font-lalezar text-[#626262] text-center mb-8 ">
        {challenge.question}
      </Text>
      </View>
    
      <Grid className="gap-5" _extra={{ className: "grid-cols-8" }}>
        {challenge.challenge_options.map(option => (
          <GridItem
            key={option.id}
            className={cn(`rounded-xl shadow-black shadow-xl h-[60px]`,gridStyle(option.id===selected))}
            _extra={{ className: gridClass }}
          >
            <Pressable className={cn("w-full h-full items-center justify-center rounded-xl ",pressStyle(option.id===selected))} onPress={()=>{
              setSelected(option.id)
              speak(option.text)
              //onAnswer(option.correct, challenge.id)}}>
              
            }}>
              <Text className={cn("font-outfit_sb text-2xl",textStyle(option.id===selected))}>{option.text}</Text>
            </Pressable>
          </GridItem>
        ))}
      </Grid>
    </View>
    {checkBtnDisplay&&<Button variant="secondary" className="mt-6 w-full h-16 pt-4 items-center" disabled={!!!selected} onPress={()=>{
      const option=challenge.challenge_options.find((item,index)=>item.id===selected)
      onAnswer(option?.correct||false,challenge.id)}} ><Text className=" py-4 text-2xl w-full h-full font-lalezar text-white">check</Text></Button>}
  </View>
)};

export default SelectChallenge;