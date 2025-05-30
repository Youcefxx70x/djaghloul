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
                {message.includes('required') && '⚠️ '}
                {message.includes('email') && '✅ '}
                {message}
            </Text>
        );
    };

    return (
        <ScreenWrapper bg="white">
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                <AntDesign name="arrowleft" size={24} color="black" />
            </TouchableOpacity>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardAvoidingView}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
            >
                <View style={styles.container}>
                    <LottieView
                        source={require('../../assets/lotties/salesman-holding-tablet.json')}
                        autoPlay
                        loop
                        style={styles.lottie}
                    />

                    <Text style={styles.title}>Hey, Welcome Back</Text>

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
                            }}
                            render={({ field: { onChange, value, onBlur } }) => (
                                <View
                                    style={[
                                        styles.inputContainer,
                                        errors.password && styles.inputError,
                                    ]}
                                >
                                    <AntDesign
                                        name="lock"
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
                                        returnKeyType="done"
                                    />
                                </View>
                            )}
                        />
                        {renderErrorMessage(errors.password?.message)}

                        <TouchableOpacity 
                            style={styles.forgetPassword}
                            onPress={() => router.push('./forgotPassword')}
                        >
                            <Text style={styles.forgetPasswordText}>Forget Password ?</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.registerButton}
                            onPress={handleSubmit(onSubmit)}
                        >
                            <Text style={styles.registerText}>Login</Text>
                        </TouchableOpacity>

                        <View style={styles.footer}>
                            <Text style={styles.footerText}>Don't have an account ?</Text>
                            <Pressable onPress={() => router.push("./signUp")}>
                                <Text style={[styles.footerText, { color: "#4285F4" }]}>
                                    Sign up
                                </Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    keyboardAvoidingView: {
        flex: 1,
    },
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
        paddingHorizontal: wp(4),
    },
    formContainer: {
        width: '100%',
        paddingHorizontal: wp(2),
    },
    lottie: {
        width: wp(40),
        height: hp(30),
        alignSelf: 'center',
    },
    title: {
        color: "#333333",
        fontSize: hp(3),
        fontWeight: "bold",
        textAlign: "left",
        alignSelf: "flex-start",
        marginBottom: hp(4),
        marginLeft: wp(5),
    },
    label: {
        fontSize: hp(1.8),
        fontWeight: "bold",
        alignSelf: "flex-start",
        marginLeft: wp(2),
        marginBottom: hp(1),
        color: "#333333",
    },
    inputContainer: {
        flexDirection: 'row',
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
    errorText: {
        color: '#ff4444',
        fontSize: hp(1.6),
        marginLeft: wp(2),
        marginBottom: hp(2),
    },
    input: {
        flex: 1,
        height: hp(6),
        color: "#333333",
    },
    forgetPassword: {
        alignSelf: "flex-end",
        marginRight: wp(2),
        marginBottom: hp(2),
    },
    forgetPasswordText: {
        color: "#4285F4",
        fontSize: hp(1.8),
        fontWeight: "bold",
    },
    registerButton: {
        backgroundColor: "#55C700",
        paddingVertical: hp(2.5),
        paddingHorizontal: wp(10),
        borderRadius: 30,
        shadowColor: "#55C700",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 4,
        elevation: 5,
        width: '100%',
        alignItems: "center",
        marginVertical: wp(3),
    },
    registerText: {
        color: "white",
        fontSize: hp(2.2),
        fontWeight: "bold",
    },
    backButton: {
        position: "absolute",
        top: hp(6),
        left: wp(6),
        zIndex: 10,
    },
    footer: {
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        marginTop: hp(2),
    },
    footerText: {
        fontSize: hp(1.8),
        color: "black",
        fontWeight: "bold",
        opacity: 0.8,
        marginHorizontal: wp(0.8),
    },
});

export default SignIn;