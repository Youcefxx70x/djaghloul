import {
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import { useState, useEffect } from 'react';
import { AntDesign } from '@expo/vector-icons';
import Fontisto from '@expo/vector-icons/Fontisto';
import { hp, wp } from '~/helpers/common';
import HeaderBar from '~/components/HeaderBar';
import { Button } from '~/components/ui/button';
import LottieView from 'lottie-react-native';
import { supabase } from '~/lib/supabase';
import { router } from 'expo-router';
import { Session } from '@supabase/supabase-js';

const Step1 = ({
  setStep,
  session,
}: {
  setStep: (step: number) => void;
  session?: Session;
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConf, setPasswordConf] = useState('');
  const [loading, setLoading] = useState(false);

  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [passwordConfFocused, setPasswordConfFocused] = useState(false);

  useEffect(() => {
    if (session) setStep(1);
  }, [session]);

  async function signUpWithEmail() {
        setLoading(true)
        if (!email || !password || !passwordConf) {
            Alert.alert("please enter your infos")
        } else if (password !== passwordConf) {
            Alert.alert("passwords dont match")

        } else {

            const {
                data: { session },
                error,
            } = await supabase.auth.signUp({
                email: email,
                password: password,
            })

            if (error) { Alert.alert(error.message) }
            else if (!session) Alert.alert('Please check your inbox for email verification!')
            else { setStep(1) }

        }

        setLoading(false)
    }


  return (
    <>
      <StatusBar barStyle="dark-content" translucent={false} />
      <SafeAreaView style={styles.container}>
        {/* 1️⃣ Fixed Header */}
        <HeaderBar
          first={
            <TouchableOpacity onPress={() => router.back()}>
              <AntDesign name="arrowleft" size={24} color="black" />
            </TouchableOpacity>
          }
        />

        {/* 2️⃣ Form wrapped in KV + ScrollView */}
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          // bump this up if your HeaderBar is taller
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : hp(4.5)}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="interactive"
          >
            <Text style={styles.title}>Create a new Account</Text>

            <LottieView
              source={require('@/assets/lotties/book.json')}
              autoPlay
              loop
              style={styles.lottie}
            />

            {/* Email */}
            <Text style={styles.label}>Enter your Email address</Text>
            <View
              style={[
                styles.inputContainer,
                {
                  borderColor: emailFocused ? '#007AFF' : '#ccc',
                  borderWidth: emailFocused ? 3 : 1,
                },
              ]}
            >
              <Fontisto name="email" size={24} style={{ paddingRight: wp(2) }} />
              <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                onFocus={() => setEmailFocused(true)}
                onBlur={() => setEmailFocused(false)}
                keyboardType="email-address"
                autoCapitalize="none"
                textContentType="emailAddress"
                returnKeyType="next"
              />
            </View>

            {/* Password */}
            <Text style={styles.label}>Enter your Password</Text>
            <View
              style={[
                styles.inputContainer,
                {
                  borderColor: passwordFocused ? '#007AFF' : '#ccc',
                  borderWidth: passwordFocused ? 3 : 1,
                },
              ]}
            >
              <Fontisto
                name="locked"
                size={24}
                style={{ paddingRight: wp(2) }}
              />
              <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
                secureTextEntry
                textContentType="password"
                returnKeyType="next"
              />
            </View>

            {/* Confirm Password */}
            <Text style={styles.label}>Confirm your Password</Text>
            <View
              style={[
                styles.inputContainer,
                {
                  borderColor: passwordConfFocused ? '#007AFF' : '#ccc',
                  borderWidth: passwordConfFocused ? 3 : 1,
                },
              ]}
            >
              <Fontisto
                name="locked"
                size={24}
                style={{ paddingRight: wp(2) }}
              />
              <TextInput
                style={styles.input}
                placeholder="Confirm password"
                value={passwordConf}
                onChangeText={setPasswordConf}
                onFocus={() => setPasswordConfFocused(true)}
                onBlur={() => setPasswordConfFocused(false)}
                secureTextEntry
                returnKeyType="done"
                onSubmitEditing={signUpWithEmail}
              />
            </View>

            <Button
              style={styles.registerButton}
              variant="primary"
              onPress={signUpWithEmail}
              disabled={loading}
            >
              <Text className="font-lalezar text-2xl">Register</Text>
            </Button>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  flex: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: wp(5),
    paddingBottom: hp(10),
  },
  lottie: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginBottom: hp(2),
  },
  title: {
    color: '#333',
    fontSize: hp(3),
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: hp(2),
  },
  label: {
    fontSize: hp(1.8),
    fontWeight: 'bold',
    marginLeft: wp(2),
    marginBottom: hp(1),
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row',
    width: '100%',
    borderRadius: 8,
    paddingHorizontal: wp(3),
    paddingVertical: wp(2),
    alignItems: 'center',
    marginVertical: 10,
  },
  input: {
    flex: 1,
    height: hp(7),
    borderRadius: 8,
    paddingHorizontal: wp(3),
    backgroundColor: 'white',
    color: '#333',
  },
  registerButton: {
    alignSelf: 'center',
    height: hp(7),
    width: wp(70),
    paddingTop: hp(1.5),
    borderRadius: 20,
    borderWidth: 1,
    marginTop: hp(2),
  },
});

export default Step1;