import {
  KeyboardAvoidingView,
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
import { useEffect } from 'react';
import { AntDesign } from '@expo/vector-icons';
import Fontisto from '@expo/vector-icons/Fontisto';
import { hp, wp } from '~/helpers/common';
import HeaderBar from '~/components/HeaderBar';
import { Button } from '~/components/ui/button';
import LottieView from 'lottie-react-native';
import { supabase } from '~/lib/supabase';
import { router } from 'expo-router';
import { Session } from '@supabase/supabase-js';
import React from 'react';
import { useForm, Controller } from 'react-hook-form';

type FormData = {
  email: string;
  password: string;
  passwordConf: string;
};

const Step1 = ({
  setStep,
  session,
}: {
  setStep: (step: number) => void;
  session?: Session;
}) => {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      email: '',
      password: '',
      passwordConf: '',
    },
    mode: 'onChange',
  });

  const password = watch('password');

  useEffect(() => {
    if (session) setStep(1);
  }, [session]);

  const onSubmit = async (data: FormData) => {
    try {
      const { data: { session }, error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
      });

      if (error) {
        Alert.alert('Error', error.message);
      } else if (!session) {
        Alert.alert('Success', 'Please check your inbox for email verification!');
      } else {
        setStep(1);
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
    }
  };

  const renderErrorMessage = (message?: string) => {
    if (!message) return null;
    return (
      <Text style={styles.errorText}>
        {message.includes('required') && '⚠️ '}
        {message.includes('email') && '✅ '}
        {message.includes('match') && '🔒 '}
        {message.includes('minimum') && '✋ '}
        {message}
      </Text>
    );
  };

  return (
    <>
      <StatusBar barStyle="dark-content" translucent={false} />
      <SafeAreaView style={styles.container}>
        <HeaderBar
          first={
            <TouchableOpacity onPress={() => router.back()}>
              <AntDesign name="arrowleft" size={24} color="black" />
            </TouchableOpacity>
          }
        />

        <KeyboardAvoidingView
          style={styles.keyboardAvoidingView}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
          <View style={styles.content}>
            <Text style={styles.title}>Create a new Account</Text>

            <LottieView
              source={require('@/assets/lotties/book.json')}
              autoPlay
              loop
              style={styles.lottie}
            />

            <View style={styles.formContainer}>
              <Text style={styles.label}>Enter your Email address</Text>
              <Controller
                control={control}
                name="email"
                rules={{
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Email is not valid',
                  },
                }}
                render={({ field: { onChange, value, onBlur } }) => (
                  <View
                    style={[
                      styles.inputContainer,
                      errors.email && styles.inputError,
                    ]}
                  >
                    <Fontisto
                      name="email"
                      size={24}
                      style={{ paddingRight: wp(2) }}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Email"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      keyboardType="email-address"
                      textContentType="emailAddress"
                      returnKeyType="next"
                    />
                  </View>
                )}
              />
              {renderErrorMessage(errors.email?.message)}

              <Text style={styles.label}>Enter your Password</Text>
              <Controller
                control={control}
                name="password"
                rules={{
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Password too short (minimum 6 characters)',
                  },
                }}
                render={({ field: { onChange, value, onBlur } }) => (
                  <View
                    style={[
                      styles.inputContainer,
                      errors.password && styles.inputError,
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
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      secureTextEntry
                      textContentType="password"
                      returnKeyType="next"
                    />
                  </View>
                )}
              />
              {renderErrorMessage(errors.password?.message)}

              <Text style={styles.label}>Confirm your Password</Text>
              <Controller
                control={control}
                name="passwordConf"
                rules={{
                  required: 'Password confirmation is required',
                  validate: value =>
                    value === password || "Passwords don't match",
                }}
                render={({ field: { onChange, value, onBlur } }) => (
                  <View
                    style={[
                      styles.inputContainer,
                      errors.passwordConf && styles.inputError,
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
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      secureTextEntry
                      returnKeyType="done"
                    />
                  </View>
                )}
              />
              {renderErrorMessage(errors.passwordConf?.message)}

              <Button
                style={styles.registerButton}
                variant="primary"
                onPress={handleSubmit(onSubmit)}
              >
                <Text className="font-lalezar text-2xl">Register</Text>
              </Button>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: wp(5),
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  lottie: {
    width: wp(50),
    height: wp(50),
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
    marginBottom: hp(0.5),
    borderWidth: 1,
    borderColor: '#ccc',
  },
  inputError: {
    borderColor: '#ff4444',
    borderWidth: 2,
  },
  errorText: {
    color: '#ff4444',
    fontSize: hp(1.6),
    marginLeft: wp(2),
    marginBottom: hp(2),
  },
  input: {
    flex: 1,
    height: hp(6),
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
    borderRadius: 10,
    borderWidth: 1,
    marginTop: hp(2),
  },
});

export default Step1;