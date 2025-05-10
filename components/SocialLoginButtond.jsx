import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons';
import Ionicons from '@expo/vector-icons/Ionicons';
import { wp } from '../helpers/common';

const SocialLoginButtons = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.googleButton}>
      <Image source={require('../assets/images/google.png')} style={styles.googleLogo} />
        <Text style={styles.googleText}>Sign in with Google</Text>
      </TouchableOpacity>

      <View style={styles.socialIcons}>
        <TouchableOpacity style={styles.iconContainer}>
        <Ionicons name="logo-facebook" size={26} color="blue" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconContainer}>
          <FontAwesome name="apple" size={24} color="#333" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SocialLoginButtons;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: wp(5),
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F4FF',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  googleText: {
    marginLeft: 12,
    fontSize: 14,
    fontWeight: '500',
    color: '#4285F4',
  },
  socialIcons: {
    flexDirection: 'row',
    marginLeft: 15,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F0F4FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  googleLogo: {
    width: 24,
    height: 24,
  },
});
