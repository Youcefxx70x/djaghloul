import { Check } from 'lucide-react-native';
import React from 'react';
import { TouchableOpacity, ImageBackground, Text, View } from 'react-native';
import { userProgress } from '~/db/schema';
import { cn } from '~/lib/utils';


type Props = {
  item: {
    id: number;
    title: string;
    image_src: string;
    
  };
  Press: (id: number) => void;
  activeCourseId:typeof userProgress.$inferSelect.activeCourseId ;
  disabled:boolean;
  hor:boolean
};

const List = ({ item, Press,activeCourseId,disabled ,hor}: Props) => {
  const active=item.id === activeCourseId
  console.log(item.id,activeCourseId)
  return (
    <TouchableOpacity
      className={cn("rounded-xl overflow-hidden",disabled&&"opacity-50",!hor?"w-full h-64 my-4":"w-32 h-56 mr-4" )}
      onPress={() => Press(Number(item.id))}
    >
        {
                active&&(<View className="rounded-md bg-green-600 flex items-center justify-center p-1.5">
                    <Check className="text-white stroke-[4] h-4 w-4"/>
                </View>)
            }
      <ImageBackground
        source={getImage(item.image_src)}
        resizeMode="cover"
        className="flex-1 justify-end"
      >
        <View className="bg-slate-200 bg-opacity-80 py-2">
          <Text className="text-orange-500 text-center text-2xl font-lalezar uppercase">
            {item.title}
          </Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

export default List;

// Map image names to actual requires
const getImage = (iconName: string) => {
  switch (iconName) {
    case '~/assets/imgs/books/math.jpg':
      return require('~/assets/imgs/books/math.jpg');
    case '~/assets/imgs/books/arabe.jpg':
      return require('~/assets/imgs/books/arabe.jpg');
    default:
      return require('~/assets/imgs/books/math.jpg'); // Fallback
  }
};
