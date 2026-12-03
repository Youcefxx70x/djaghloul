import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image } from 'react-native';
import { hp, wp } from '~/lib/helpers/common';

export default function PremiumDrawer({ onBuy }: { onBuy: () => void }) {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [name, setName] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>الدفع بواسطة البطاقة البنكية</Text>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>رقم البطاقة</Text>
        <TextInput
          style={styles.input}
          placeholder="1234 5678 9012 3456"
          keyboardType="numeric"
          value={cardNumber}
          onChangeText={setCardNumber}
          maxLength={19}
        />
      </View>
      <View style={styles.row}>
        <View style={[styles.inputGroup, { flex: 1, marginRight: wp(2) }]}>
          <Text style={styles.label}>تاريخ الانتهاء</Text>
          <TextInput
            style={styles.input}
            placeholder="MM/YY"
            keyboardType="numeric"
            value={expiry}
            onChangeText={setExpiry}
            maxLength={5}
          />
        </View>
        <View style={[styles.inputGroup, { flex: 1 }]}>
          <Text style={styles.label}>CVC</Text>
          <TextInput
            style={styles.input}
            placeholder="123"
            keyboardType="numeric"
            value={cvc}
            onChangeText={setCvc}
            maxLength={4}
          />
        </View>
      </View>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>اسم حامل البطاقة</Text>
        <TextInput
          style={styles.input}
          placeholder="الاسم الكامل"
          value={name}
          onChangeText={setName}
        />
      </View>
      <TouchableOpacity style={styles.buyButton} onPress={onBuy}>
        <Image source={require('@/assets/icons/flash.png')} style={styles.stripeIcon} />
        <Text style={styles.buyButtonText}>شراء الآن</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: wp(6),
    borderTopRightRadius: wp(6),
    padding: wp(6),
    alignItems: 'center',
  },
  title: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(3),
    color: '#7B2CBF',
    marginBottom: hp(2),
    textAlign: 'center',
  },
  inputGroup: {
    width: '100%',
    marginBottom: hp(2),
  },
  label: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(2),
    color: '#7B2CBF',
    marginBottom: hp(0.5),
    textAlign: 'right',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: wp(2),
    padding: wp(2),
    fontSize: hp(2.2),
    backgroundColor: '#F8F8F8',
    textAlign: 'right',
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: hp(2),
  },
  buyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#635BFF',
    borderRadius: wp(3),
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(6),
    marginTop: hp(2),
    width: '100%',
    justifyContent: 'center',
  },
  buyButtonText: {
    color: '#fff',
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(2.5),
    marginLeft: wp(2),
  },
  stripeIcon: {
    width: wp(8),
    height: hp(4),
    resizeMode: 'contain',
  },
});
