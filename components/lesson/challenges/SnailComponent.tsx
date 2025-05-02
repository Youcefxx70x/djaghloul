import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import SvgSnail from '@/assets/imgs/snail.svg';
import TypeWriterEffect from 'react-native-typewriter-effect';

const SnailComponent = () => {
  return (
    <View  className="w-full h-[81px] flex-row justify-center items-center mx-auto">
      <SvgSnail width={80} height={80} />
      <View style={styles.bubbleContainer}>
        <View style={styles.bubble}>
          {/*<Text className="font-outfit_sb text-md text-[#626262]">Guide or help sentence explain how to solve the question</Text>*/}
          <Text className="font-outfit_sb text-md text-[#626262]"><TypeWriterEffect content="Guide or help sentence explain how to solve the question " /></Text>
          <View style={styles.tail} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  snail: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
  bubbleContainer: {
    flex: 1,
    marginLeft: 10,
  },
  bubble: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 10,
    position: 'relative',
    borderWidth: 1,
    borderColor: '#CCCCCC',
  },
 
  tail: {
    position: 'absolute',
    left: -10,
    top: 20,
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderTopWidth: 10,
    borderTopColor: 'transparent',
    borderRightWidth: 10,
    borderRightColor: '#CCCCCC',
    borderBottomWidth: 10,
    borderBottomColor: 'transparent',
  },
});

export default  SnailComponent;