import { Check } from 'lucide-react-native';
import React from 'react';
import { TouchableOpacity, ImageBackground, Text, View,StyleSheet } from 'react-native';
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
    style={[
      styles.base,
      disabled && styles.disabled,
      hor ? styles.horizontal : styles.vertical
    ]}      onPress={() => Press(Number(item.id))}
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
const styles = StyleSheet.create({
  base: {
    borderRadius: 16, // rounded-xl ≈ 1rem = 16px
    overflow: 'hidden',
    shadowColor: 'black',  
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  disabled: {
    opacity: 0.5,
    backgroundColor: 'gray',
  },
  vertical: {
    width: '100%',
    height: 259, // h-64 ≈ 64 * 4
    marginVertical: 16, // my-4 ≈ 1rem = 16px
  },
  horizontal: {
    width: 128,  // w-32 = 32 * 4
    height: 224, // h-56 = 56 * 4
  },
});

