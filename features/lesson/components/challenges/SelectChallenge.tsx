import React, { useState } from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { Grid, GridItem } from '~/components/ui/grid';
import { cn } from '~/lib/utils';
import { Button } from '~/components/ui/button';
import { hp } from '~/lib/helpers/common';

type Props = {
  challenge: {
    id: number;
    question: string;
    image_src?: string;
    challenge_options: { id: number; text: string; correct: boolean }[];
  };
  onAnswer: (isCorrect: boolean, challengeId: number) => void;
  checkBtnDisplay: boolean;
  speak: (t: string) => void;
};

const SelectChallenge = ({ challenge, onAnswer, checkBtnDisplay, speak }: Props) => {
  const gridClass: string = challenge.challenge_options.length === 2 ? 'col-span-8' : 'col-span-4';
  const [selected, setSelected] = useState<number | null>(null);

  const textStyle = (bol: boolean) => {
    return bol ? 'text-slate-500' : 'text-[#676767]';
  };

  const gridStyle = (bol: boolean) => {
    return bol ? 'border-4 border-orange-300 rounded-2xl' : 'border-[#D9D9D9] border-b-4';
  };

  const pressStyle = (bol: boolean) => {
    return bol ? 'bg-yellow-300' : 'bg-white';
  };

  return (
    <View className="flex-1 px-6 bg-white">
      <View className="flex-1 items-center justify-around">
        <View className="flex items-center gap-3">
          {challenge.image_src ? (
            <Image
              source={{ uri: challenge.image_src }}
              style={{
                width: hp(35),
                height: hp(35),
                borderRadius: 16,
                borderWidth: 3,
                borderColor: 'black',
                shadowColor: '#FFFFFF',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.25,
                shadowRadius: 3.84,
              }}
              resizeMode="contain"
            />
          ) : (
            <View className="bg-red-800 h-30 w-30" />
          )}
          <Text className="text-2xl font-lalezar text-[#626262] text-center bg-yellow-200 p-2 rounded-lg px-4 pt-3">
            {challenge.question}
          </Text>
        </View>

        <Grid className="gap-5" _extra={{ className: 'grid-cols-8' }}>
          {challenge.challenge_options.map(option => (
            <GridItem
              key={option.id}
              className={cn('rounded-xl shadow-black shadow-xl h-[60px]', gridStyle(option.id === selected))}
              _extra={{ className: gridClass }}
            >
              <Pressable
                className={cn(
                  'w-full h-full items-center justify-center rounded-xl',
                  pressStyle(option.id === selected)
                )}
                onPress={() => {
                  setSelected(option.id);
                  speak(option.text);
                }}
              >
                <Text className={cn('font-outfit_sb text-2xl', textStyle(option.id === selected))}>
                  {option.text}
                </Text>
              </Pressable>
            </GridItem>
          ))}
        </Grid>
      </View>

      {checkBtnDisplay && (
        <Button
          variant="secondary"
          className="mt-6 w-full h-16 pt-4 items-center"
          disabled={!selected}
          onPress={() => {
            const option = challenge.challenge_options.find(item => item.id === selected);
            onAnswer(option?.correct || false, challenge.id);
          }}
        >
          <Text className="py-4 text-2xl w-full h-full font-lalezar text-white">تحقق</Text>
        </Button>
      )}
    </View>
  );
};

export default SelectChallenge;
