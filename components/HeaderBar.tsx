
import { View, StyleSheet } from 'react-native';
import { hp } from '~/helpers/common';

const HeaderBar = ({ first, middle, last }:any) => {
  return (
    <View style={styles.topBar}>
      {first ? <View style={styles.first}>{first}</View> : <View style={styles.placeholder} />}
      {middle ? <View style={styles.middle}>{middle}</View> : <View style={styles.placeholder} />}
      {last ? <View style={styles.last}>{last}</View> : <View style={styles.placeholder} />}
    </View>
  );
};
export default HeaderBar;

const styles = StyleSheet.create({
  topBar: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp(0.5),
    justifyContent: 'space-between',
    paddingVertical:5,
  },
  first: {
    flex: 1,
    alignItems: 'flex-start',
  },
  middle: {
    flex: 2,
    alignItems: 'center',
  },
  last: {
    flex: 1,
    alignItems: 'flex-end',
  },
  placeholder: {
    flex: 1, // Ensures layout remains consistent
  },
});


