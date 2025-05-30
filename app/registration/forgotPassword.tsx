import React, { useEffect, useState } from 'react';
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
import { supabase, supabaseUrl } from '~/lib/supabase';
import { AntDesign } from '@expo/vector-icons';
import Fontisto from '@expo/vector-icons/Fontisto';
import LottieView from 'lottie-react-native';
import { router } from 'expo-router';
import { hp, wp } from '~/helpers/common';
import ScreenWrapper from '~/components/ScreenWrapper';
import { useForm, Controller } from 'react-hook-form';

type FormData = {
    email: string;
};

const ForgotPassword = () => {
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        defaultValues: {
            email: '',
        },
        mode: 'onChange',
    });

    const [isFocused, setIsFocused] = useState(false);

    useEffect(() => {
        // Test Supabase connection
        const testConnection = async () => {
            try {
                const { data, error } = await supabase.from('profiles').select('count').limit(1);
                if (error) {
                    console.error('Supabase connection test error:', error);
                } else {
                    console.log('Supabase connection successful');
                }
            } catch (error) {
                console.error('Failed to test Supabase connection:', error);
            }
        };

        testConnection();
    }, []);

    const onSubmit = async (data: FormData) => {
        try {
            console.log('Attempting password reset for:', data.email);
            
            // Send the reset password email using the configured redirect URL
            const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
                redirectTo: 'djaghloul://reset-password'
            });

            if (error) {
                console.error('Password reset error:', error);
                Alert.alert('Error', `Reset password failed: ${error.message}`);
            } else {
                Alert.alert(
                    'Success',
                    'Check your email for the password reset link.\n\n' +
                    'Important: When opening the link, make sure to:\n' +
                    '1. Open it on your mobile device\n' +
                    '2. Choose to open with "djaghloul" app\n' +
                    '3. If using Expo Go, select "Open in Expo Go"',
                    [
                        {
                            text: 'OK',
                            onPress: () => router.back(),
                        },
                    ]
                );
            }
        } catch (error) {
            console.error('Unexpected error during password reset:', error);
            Alert.alert('Error', 'An unexpected error occurred during password reset');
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
                        source={require('@/assets/lotties/book.json')}
                        autoPlay
                        loop
                        style={styles.lottie}
                    />

                    <Text style={styles.title}>Forgot Password?</Text>
                    <Text style={styles.subtitle}>
                        Don't worry! It happens. Please enter the email address associated with your account.
                    </Text>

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
                                        placeholder="Email"
                                        value={value}
                                        onChangeText={onChange}
                                        onBlur={() => {
                                            setIsFocused(false);
                                            onBlur();
                                        }}
                                        onFocus={() => setIsFocused(true)}
                                        keyboardType="email-address"
                                        textContentType="emailAddress"
                                        returnKeyType="done"
                                        onSubmitEditing={handleSubmit(onSubmit)}
                                    />
                                </View>
                            )}
                        />
                        {renderErrorMessage(errors.email?.message)}

                        <TouchableOpacity
                            style={styles.submitButton}
                            onPress={handleSubmit(onSubmit)}
                        >
                            <Text style={styles.submitText}>Send Reset Link</Text>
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
        width: wp(60),
        height: hp(30),
        alignSelf: 'center',
    },
    title: {
        color: "#333333",
        fontSize: hp(3),
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: hp(2),
    },
    subtitle: {
        color: "#666666",
        fontSize: hp(1.8),
        textAlign: "center",
        marginBottom: hp(4),
        paddingHorizontal: wp(8),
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
        color: "#333333",
    },
    submitButton: {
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
    submitText: {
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
});

export default ForgotPassword; 