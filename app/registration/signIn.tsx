import React from 'react';
import {
    Alert,
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    Pressable,
    KeyboardAvoidingView,
    Platform,
    TextInput,
    Keyboard,
    TouchableWithoutFeedback,
} from 'react-native';
import { supabase } from '~/lib/supabase';
import { AntDesign } from '@expo/vector-icons';
import Fontisto from '@expo/vector-icons/Fontisto';
import { SafeAreaView } from 'react-native-safe-area-context';
import LottieView from 'lottie-react-native';
import { router, useRouter } from 'expo-router';
import { hp, wp } from '~/helpers/common';
import ScreenWrapper from '~/components/ScreenWrapper';
import { useForm, Controller } from 'react-hook-form';
import { Button } from '~/components/ui/button';
import HeaderBar from '~/components/HeaderBar';
import GoogleAuth from '~/components/logic/sign_up/GoogleAuth';

type FormData = {
    email: string;
    password: string;
};

const SignIn = () => {
    const router = useRouter();
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        defaultValues: {
            email: '',
            password: '',
        },
        mode: 'onChange',
    });

    const onSubmit = async (data: FormData) => {
        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: data.email,
                password: data.password,
            });

            if (error) {
                Alert.alert('Error', error.message);
            } else {
                router.replace('../');
            }
        } catch (error) {
            Alert.alert('Error', 'An unexpected error occurred');
        }
    };

    const renderErrorMessage = (message?: string) => {
        if (!message) return null;
        return (
            <Text style={styles.errorText}>
                {message.includes('الزامي') && '⚠️ '}
                {message.includes('البريد الالكتروني') && '✅ '}
                {message}
            </Text>
        );
    };

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
                    <View style={{ flex: 1 }}>
                        <HeaderBar
                            first={
                                <TouchableOpacity onPress={() => router.back()} style={{ padding: 18 }}>
                                    <AntDesign name="arrowleft" size={24} color="black" />
                                </TouchableOpacity>
                            }
                        />

                        <KeyboardAvoidingView
                            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                            style={styles.keyboardAvoidingView}
                            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
                        >
                            <View style={styles.container}>
                                <LottieView
                                    source={require('../../assets/lotties/cat.json')}
                                    autoPlay
                                    loop
                                    style={styles.lottie}
                                />

                                <Text style={styles.title}>أهلا وسهلا مرحبا بعودتك</Text>

                                <View style={styles.formContainer}>
                                    <Text style={styles.label}>أدخل بريدك الالكتروني</Text>
                                    <Controller
                                        control={control}
                                        name="email"
                                        rules={{
                                            required: 'البريد الالكتروني مطلوب',
                                            pattern: {
                                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                message: 'البريد الالكتروني غير صالح',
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

                                    <Text style={styles.label}>أدخل كامة السر</Text>
                                    <Controller
                                        control={control}
                                        name="password"
                                        rules={{
                                            required: 'كلمة السر مطلوبة',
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
                                                    <AntDesign
                                                        name="lock"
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
                                                        returnKeyType="done"
                                                    />
                                                </View>
                                            );
                                        }}
                                    />
                                    {renderErrorMessage(errors.password?.message)}

                                    <TouchableOpacity
                                        style={styles.forgetPassword}
                                        onPress={() => router.push('./forgotPassword')}
                                    >
                                        <Text style={styles.forgetPasswordText}>نسيت كلمة السر ؟</Text>
                                    </TouchableOpacity>

                                    <Button
                                        style={styles.registerButton}
                                        variant="primary"
                                        onPress={handleSubmit(onSubmit)}
                                    >
                                        <Text className="font-lalezar text-2xl text-white">دخول</Text>
                                    </Button>

                                    <View style={styles.footer}>
                                        <Text style={styles.footerText}>ليس لديك حساب ؟</Text>
                                        <Pressable onPress={() => router.push("./signUp")}>
                                            <Text style={[styles.footerText, { color: "#4285F4" }]}>
                                                تسجيل جديد
                                            </Text>
                                        </Pressable>
                                    </View>
                                </View>
                                <GoogleAuth/>
                            </View>
                            
                        </KeyboardAvoidingView>
                    </View>
                
            </TouchableWithoutFeedback>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    keyboardAvoidingView: {
        flex: 1,
    },
    container: {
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
        width: hp(25),
        height: hp(25),
        alignSelf: 'center',
    },
    title: {
        color: "#38BDF8",
        fontSize: hp(3.2),
        fontFamily: "Lalezar_400Regular",
    },
    label: {
        fontSize: hp(2.2),
        alignSelf: "flex-end",
        marginRight: wp(2),
        textAlign: "right",
        color: "#333333",
        fontFamily: "Lalezar_400Regular",
    },
    inputContainer: {
        flexDirection: "row-reverse",
        width: '100%',
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        paddingHorizontal: wp(3),
        paddingVertical: wp(2),
        alignItems: 'center',
        marginBottom: hp(0.5),
        backgroundColor: "white",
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
        fontSize: hp(1.6),
        marginRight: wp(2),
        marginBottom: hp(2),
        alignSelf: 'flex-end',
    },
    input: {
        flex: 1,
        height: hp(6),
        color: "#333333",
        fontFamily: "Lalezar_400Regular",
        textAlign: "right",
        fontSize: hp(2.1),
        marginRight: wp(2),
    },
    forgetPassword: {
        alignSelf: "flex-start",
        marginLeft: wp(2),
    },
    forgetPasswordText: {
        color: "#4285F4",
        fontSize: hp(1.8),
        fontFamily: "Lalezar_400Regular",
    },
    registerButton: {
        alignSelf: 'center',
        height: hp(7),
        width: wp(70),
        paddingTop: hp(1.5),
        borderRadius: 10,
        borderWidth: 1,
        marginTop: hp(1),
    },
    registerText: {
        color: "white",
        fontSize: hp(2.2),
        fontWeight: "bold",
    },
    footer: {
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row-reverse",
        marginTop: hp(1),
    },
    footerText: {
        fontSize: hp(2),
        color: "black",
        fontFamily: "Lalezar_400Regular",
        opacity: 0.8,
        marginHorizontal: wp(0.8),
    },
});

export default SignIn;
