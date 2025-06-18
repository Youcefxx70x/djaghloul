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
  Keyboard,
  TouchableWithoutFeedback,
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
import GoogleAuth from './GoogleAuth';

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
        {message.includes('اجباري') && '⚠️ '}
        {message.includes('الايميل') && '✅ '}
        {message.includes('تطابق') && '🔒 '}
        {message.includes('على الأقل') && '✋ '}
        {message}
      </Text>
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={{ flex: 1 }}>
          <StatusBar barStyle="dark-content" translucent={false} />
          <HeaderBar
            first={
              <TouchableOpacity onPress={() => router.back()} style={{ padding: 18 }}>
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
              <LottieView
                source={require('@/assets/lotties/book.json')}
                autoPlay
                loop
                style={styles.lottie}
              />
              <Text style={styles.title}>انشاء حساب جديد</Text>



              <View style={styles.formContainer}>
                <Text style={styles.label}>ادخل بريدك الالكتروني</Text>
                <Controller
                  control={control}
                  name="email"
                  rules={{
                    required: 'الايمايل الزامي',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'الايمايل غير صالح',
                    },
                  }}
                  render={({ field: { onChange, value, onBlur } }) => {
                    const [isFocused, setIsFocused] = React.useState(false);
                    return (
                      <View
                        style={[
                          styles.inputContainer,
                          errors.email && styles.inputError,
                          isFocused && styles.inputFocused,
                        ]}
                      >
                        <Fontisto
                          name="email"
                          size={24}
                          style={{ paddingRight: wp(2) }}
                        />
                        <TextInput
                          style={styles.input}
                          placeholder="البريد الالكتروني"
                          value={value}
                          onChangeText={onChange}
                          onBlur={() => {
                            onBlur();
                            setIsFocused(false);
                          }}
                          onFocus={() => setIsFocused(true)}
                          keyboardType="email-address"
                          textContentType="emailAddress"
                          returnKeyType="next"
                        />
                      </View>
                    );
                  }}
                />
                {renderErrorMessage(errors.email?.message)}

                <Text style={styles.label}>ادخل كلمة السر</Text>
                <Controller
                  control={control}
                  name="password"
                  rules={{
                    required: 'كلمة السر الزامية',
                    minLength: {
                      value: 6,
                      message: 'كلمة سر قصيرة جدا، يجب ان تكون 6 احرف على الاقل',
                    },
                  }}
                  render={({ field: { onChange, value, onBlur } }) => {
                    const [isFocused, setIsFocused] = React.useState(false);
                    return (
                      <View
                        style={[
                          styles.inputContainer,
                          errors.password && styles.inputError,
                          isFocused && styles.inputFocused,
                        ]}
                      >
                        <Fontisto
                          name="locked"
                          size={24}
                          style={{ paddingRight: wp(2) }}
                        />
                        <TextInput
                          style={styles.input}
                          placeholder="كلمة السر"
                          value={value}
                          onChangeText={onChange}
                          onBlur={() => {
                            onBlur();
                            setIsFocused(false);
                          }}
                          onFocus={() => setIsFocused(true)}
                          secureTextEntry
                          textContentType="password"
                          returnKeyType="next"
                        />
                      </View>
                    );
                  }}
                />
                {renderErrorMessage(errors.password?.message)}

                <Text style={styles.label}>أكد كلمة السر</Text>
                <Controller
                  control={control}
                  name="passwordConf"
                  rules={{
                    required: 'التأكيد الزامي',
                    validate: value =>
                      value === password || "كلمة السر غير متطابقة",
                  }}
                  render={({ field: { onChange, value, onBlur } }) => {
                    const [isFocused, setIsFocused] = React.useState(false);
                    return (
                      <View
                        style={[
                          styles.inputContainer,
                          errors.passwordConf && styles.inputError,
                          isFocused && styles.inputFocused,
                        ]}
                      >
                        <Fontisto
                          name="locked"
                          size={24}
                          style={{ paddingRight: wp(2) }}
                        />
                        <TextInput
                          style={styles.input}
                          placeholder="تأكيد كلمة السر"
                          value={value}
                          onChangeText={onChange}
                          onBlur={() => {
                            onBlur();
                            setIsFocused(false);
                          }}
                          onFocus={() => setIsFocused(true)}
                          secureTextEntry
                          returnKeyType="done"
                        />
                      </View>
                    );
                  }}
                />
                {renderErrorMessage(errors.passwordConf?.message)}

                
              </View>
              <Button
                  style={styles.registerButton}
                  variant="primary"
                  onPress={handleSubmit(onSubmit)}
                >
                 
                  <Text className="font-lalezar text-2xl text-white">تسجيل</Text>
                </Button>
              <GoogleAuth setStep={setStep}/>
            </View>
              
          </KeyboardAvoidingView>
        </View>
       
      </TouchableWithoutFeedback>

    </SafeAreaView>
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
    justifyContent: "space-evenly",
    alignItems: "center",
    backgroundColor: "white",
    paddingHorizontal: wp(4),
  },
  formContainer: {
    width: '100%',
    paddingHorizontal: wp(2),
  },

  lottie: {
    width: hp(22),
    height: hp(22),
    alignSelf: 'center',
  },
  title: {
    color: '#38BDF8',
    fontSize: hp(4),
    textAlign: 'center',
    fontFamily: 'Lalezar_400Regular',
  },
  label: {
    fontSize: hp(2.2),
    color: '#333',
    fontFamily: 'Lalezar_400Regular',
    textAlign: 'right',
  },
  inputContainer: {
    flexDirection: "row-reverse",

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
  inputFocused: {
    borderColor: '#4285F4',
    borderWidth: 4,
  },
  errorText: {
    color: '#ff4444',
    fontSize: hp(1.8),
    marginBottom: hp(2),
    textAlign: 'right',
    fontFamily: 'Lalezar_400Regular',
    marginRight: wp(2),
  },
  input: {
    flex: 1,
    height: hp(6),
    borderRadius: 8,
    paddingHorizontal: wp(3),
    backgroundColor: 'white',
    color: '#333',
    textAlign: 'right',
    fontSize: hp(2.1),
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