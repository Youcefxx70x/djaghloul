import { Check } from 'lucide-react-native';
import React from 'react';
import { TouchableOpacity, ImageBackground, Text, View, StyleSheet } from 'react-native';
import { userProgress } from '~/db/schema';
import { hp, wp } from '~/helpers/common';
import { cn } from '~/lib/utils';

type Props = {
  item: {
    id: number;
    title: string;
    image_src: string;
  };
  Press: (id: number) => void;
  activeCourseId: typeof userProgress.$inferSelect.activeCourseId;
  disabled: boolean;
  hor: boolean;
};

const List = ({ item, Press, activeCourseId, disabled, hor }: Props) => {
  const active = item.id === activeCourseId;

  return (
    <TouchableOpacity
      style={[
        styles.base,
        disabled && styles.disabled,
        hor ? styles.horizontal : styles.vertical
      ]}
      onPress={() => Press(Number(item.id))}
    >
      <ImageBackground
        source={getImage(item.image_src)}
        resizeMode="cover"
        className="flex-1 justify-end"
      >
        <View style={[
          styles.textContainer,
          active && styles.activeTextContainer
        ]}>
          <Text style={[
            styles.text,
            active && styles.activeText
          ]}>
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
    borderRadius: 16,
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
    height: 259,
    marginVertical: 16,
  },
  horizontal: {
    width: wp(40),
    height: hp(30),
  },
  textContainer: {
    backgroundColor: 'rgba(226, 232, 240, 0.8)',
    paddingVertical: 8,
  },
  activeTextContainer: {
    backgroundColor: 'rgba(34, 197, 94, 0.9)', // Green background when active
  },
  text: {
    color: '#EA580C',
    textAlign: 'center',
    fontSize: 24,
    fontFamily: 'Lalezar_400Regular',
    textTransform: 'uppercase',
  },
  activeText: {
    color: '#FFFFFF', // White text when active
  }
});

