import React, { useState, useEffect } from 'react';
import {
    Alert,
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    TextInput,
} from 'react-native';
import { supabase } from '~/lib/supabase';
import { AntDesign } from '@expo/vector-icons';
import Fontisto from '@expo/vector-icons/Fontisto';
import LottieView from 'lottie-react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { hp, wp } from '~/helpers/common';
import ScreenWrapper from '~/components/ScreenWrapper';
import { useForm, Controller } from 'react-hook-form';

type FormData = {
    password: string;
    confirmPassword: string;
};

const ResetPassword = () => {
    const params = useLocalSearchParams();
    const {
        control,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<FormData>({
        defaultValues: {
            password: '',
            confirmPassword: '',
        },
        mode: 'onChange',
    });

    const [isFocused, setIsFocused] = useState({
        password: false,
        confirmPassword: false,
    });

    useEffect(() => {
        // Check if we have an active session
        const checkSession = async () => {
            const { data: { session }, error } = await supabase.auth.getSession();
            if (!session || error) {
                Alert.alert(
                    'Error',
                    'Your password reset link has expired or is invalid. Please request a new one.',
                    [
                        {
                            text: 'OK',
                            onPress: () => router.replace('/registration/forgotPassword'),
                        },
                    ]
                );
            }
        };

        checkSession();
    }, []);

    const password = watch('password');

    const onSubmit = async (data: FormData) => {
        try {
            // First verify we have a session
            const { data: { session } } = await supabase.auth.getSession();
            
            if (!session) {
                Alert.alert(
                    'Error',
                    'Your session has expired. Please request a new password reset link.',
                    [
                        {
                            text: 'OK',
                            onPress: () => router.replace('/registration/forgotPassword'),
                        },
                    ]
                );
                return;
            }

            const { error } = await supabase.auth.updateUser({
                password: data.password
            });

            if (error) {
                Alert.alert('Error', error.message);
            } else {
                // Sign out the user after successful password reset
                await supabase.auth.signOut();
                
                Alert.alert(
                    'Success',
                    'Your password has been successfully reset. Please sign in with your new password.',
                    [
                        {
                            text: 'OK',
                            onPress: () => router.replace('/registration/signIn'),
                        },
                    ]
                );
            }
        } catch (error) {
            console.error('Password reset error:', error);
            Alert.alert('Error', 'An unexpected error occurred while resetting your password');
        }
    };

    const renderErrorMessage = (message?: string) => {
        if (!message) return null;
        return (
            <Text style={styles.errorText}>
                {message.includes('required') && '⚠️ '}
                {message.includes('minimum') && '✋ '}
                {message.includes('match') && '🔒 '}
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
                        source={require('@/assets/lotties/book.json')}
                        autoPlay
                        loop
                        style={styles.lottie}
                    />

                    <Text style={styles.title}>Reset Password</Text>
                    <Text style={styles.subtitle}>
                        Please enter your new password below.
                    </Text>

                    <View style={styles.formContainer}>
                        <Text style={styles.label}>New Password</Text>
                        <Controller
                            control={control}
                            name="password"
                            rules={{
                                required: 'Password is required',
                                minLength: {
                                    value: 6,
                                    message: 'Password must be at least 6 characters',
                                },
                            }}
                            render={({ field: { onChange, value, onBlur } }) => (
                                <View
                                    style={[
                                        styles.inputContainer,
                                        errors.password && styles.inputError,
                                        isFocused.password && styles.inputFocused,
                                    ]}
                                >
                                    <Fontisto
                                        name="locked"
                                        size={24}
                                        style={{ paddingRight: wp(2) }}
                                    />
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Enter new password"
                                        value={value}
                                        onChangeText={onChange}
                                        onBlur={() => {
                                            setIsFocused(prev => ({ ...prev, password: false }));
                                            onBlur();
                                        }}
                                        onFocus={() => setIsFocused(prev => ({ ...prev, password: true }))}
                                        secureTextEntry
                                        returnKeyType="next"
                                    />
                                </View>
                            )}
                        />
                        {renderErrorMessage(errors.password?.message)}

                        <Text style={styles.label}>Confirm New Password</Text>
                        <Controller
                            control={control}
                            name="confirmPassword"
                            rules={{
                                required: 'Please confirm your password',
                                validate: value =>
                                    value === password || "Passwords don't match",
                            }}
                            render={({ field: { onChange, value, onBlur } }) => (
                                <View
                                    style={[
                                        styles.inputContainer,
                                        errors.confirmPassword && styles.inputError,
                                        isFocused.confirmPassword && styles.inputFocused,
                                    ]}
                                >
                                    <Fontisto
                                        name="locked"
                                        size={24}
                                        style={{ paddingRight: wp(2) }}
                                    />
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Confirm new password"
                                        value={value}
                                        onChangeText={onChange}
                                        onBlur={() => {
                                            setIsFocused(prev => ({ ...prev, confirmPassword: false }));
                                            onBlur();
                                        }}
                                        onFocus={() => setIsFocused(prev => ({ ...prev, confirmPassword: true }))}
                                        secureTextEntry
                                        returnKeyType="done"
                                        onSubmitEditing={handleSubmit(onSubmit)}
                                    />
                                </View>
                            )}
                        />
                        {renderErrorMessage(errors.confirmPassword?.message)}

                        <TouchableOpacity
                            style={styles.submitButton}
                            onPress={handleSubmit(onSubmit)}
                        >
                            <Text style={styles.submitText}>Reset Password</Text>
                        </TouchableOpacity>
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
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
        paddingHorizontal: wp(4),
    },
    formContainer: {
        width: '100%',
        paddingHorizontal: wp(2),
    },
    lottie: {
        width: wp(60),
        height: hp(30),
        alignSelf: 'center',
    },
    title: {
        color: '#333333',
        fontSize: hp(3),
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: hp(2),
    },
    subtitle: {
        color: '#666666',
        fontSize: hp(1.8),
        textAlign: 'center',
        marginBottom: hp(4),
        paddingHorizontal: wp(8),
    },
    label: {
        fontSize: hp(1.8),
        fontWeight: 'bold',
        alignSelf: 'flex-start',
        marginLeft: wp(2),
        marginBottom: hp(1),
        color: '#333333',
    },
    inputContainer: {
        flexDirection: 'row',
        width: '100%',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: wp(3),
        paddingVertical: wp(2),
        alignItems: 'center',
        marginBottom: hp(0.5),
        backgroundColor: 'white',
    },
    inputError: {
        borderColor: '#ff4444',
        borderWidth: 2,
    },
    inputFocused: {
        borderColor: '#4285F4',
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
        color: '#333333',
    },
    submitButton: {
        backgroundColor: '#55C700',
        paddingVertical: hp(2.5),
        paddingHorizontal: wp(10),
        borderRadius: 30,
        shadowColor: '#55C700',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 4,
        elevation: 5,
        width: '100%',
        alignItems: 'center',
        marginVertical: wp(3),
    },
    submitText: {
        color: 'white',
        fontSize: hp(2.2),
        fontWeight: 'bold',
    },
    backButton: {
        position: 'absolute',
        top: hp(6),
        left: wp(6),
        zIndex: 10,
    },
});

export default ResetPassword; 