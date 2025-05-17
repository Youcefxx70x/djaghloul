import React from 'react';
import { Alert, StyleSheet, View, Text, Image, TouchableOpacity, Pressable } from 'react-native';
import { useState, useEffect } from 'react'
import { supabase } from '~/lib/supabase'
import Auth from '~/components/Auth'
import { AntDesign } from '@expo/vector-icons';
import Fontisto from '@expo/vector-icons/Fontisto';
import Auth2 from '~/components/Auth2'
import Account from '~/components/logic/sign_up/Account'
import { Session } from '@supabase/supabase-js'
import Input from "../../components/input";
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from '~/components/ui/button';
import LottieView from 'lottie-react-native';
import { Link, router, useRouter } from 'expo-router';
import { hp, wp } from '~/helpers/common';
import ScreenWrapper from '~/components/ScreenWrapper';
import SocialLoginButtons from "../../components/SocialLoginButtond";

const SignIn = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const router = useRouter()



    async function signInWithEmail() {
        setLoading(true)
        const { error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
        })

        if (error) Alert.alert(error.message)


        setLoading(false)
        if (!error) router.replace('../')
    }



    return (

        <ScreenWrapper bg="white">
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                <AntDesign name="arrowleft" size={24} color="black" />
            </TouchableOpacity>
            <View style={styles.container}>
                {/* Snail Image */}
                <LottieView
                    source={require('../../assets/lotties/salesman-holding-tablet.json')}
                    autoPlay
                    loop
                    style={styles.lottie} />
              

                {/* Title */}
                <Text style={styles.title}>Hey, Welcome Back

                </Text>

                {/* Input Fields */}

                <Text style={styles.label}>Enter your Email address</Text>
                <Input
                    placeholder="Email"
                    value={email}

                    icon={
                        <Fontisto name="email" size={24} color="black" style={{ paddingRight: wp(2) }} />
                    }
                    onChangeText={(text: string) => setEmail(text)}
                />
                
                <Text style={styles.label}>Enter your Password</Text>
                
                <Input

                    placeholder="Password"
                    icon={<AntDesign name="lock" size={24} color="black" style={{ paddingRight: wp(2) }} />}
                    onChangeText={(text: string) => setPassword(text)}
                    value={password}
                    secureTextEntry={true}


                />

                <TouchableOpacity style={styles.forgetpassword}>
                    <Text style={styles.forgetpassword}>Forget Password ?</Text>

                </TouchableOpacity>
                


                {/* Register Button */}
                <TouchableOpacity style={styles.registerButton} onPress={() => signInWithEmail()} disabled={loading} >
                    <Text style={styles.registerText}>Login</Text>
                </TouchableOpacity>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Don't have an account ?</Text>
                    <Pressable onPress={() => router.push("./signUp")}>
                        <Text style={[styles.footerText, { color: "#4285F4" }]}>Sign up</Text>
                    </Pressable>

                </View>
            </View>
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    lottie: {
        width: 130,
        height: 230,
        alignSelf: 'center',
      
    },
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
        paddingHorizontal: wp(4),

    },

    title: {
        color: "#333333", // Changed to a black close to grey
        fontSize: hp(3),
        fontWeight: "bold",
        textAlign: "left", // Changed alignment to start
        alignSelf: "flex-start", // Ensures alignment starts from the left
        marginBottom: hp(4),
        marginLeft: wp(5),
    },
    label: {
        fontSize: hp(1.8),
        fontWeight: "bold",
        alignSelf: "flex-start",
        marginLeft: wp(5),
        marginBottom: hp(1),
        color: "#333333", // Changed to a black close to grey
    },
    input: {
        width: hp(40),
        height: hp(7),
        borderWidth: 1,

        borderColor: "#ddd",
        borderRadius: 8,
        paddingHorizontal: wp(3),
        backgroundColor: "white",
        marginBottom: hp(2),
        color: "#333333", // Changed to a black close to grey for input text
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
        width: wp(80),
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
    forgetpassword: {
        color: "#4285F4",
        fontSize: hp(1.8),
        fontWeight: "bold",
        alignSelf: "flex-end",
        marginRight: wp(4),
        marginBottom: hp(0.5),
    },
    footer: {
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
    },
    footerText: {
        fontSize: hp(1.8),
        color: "black",
        fontWeight: "bold",
        opacity: 0.8,
        marginHorizontal: wp(0.8),
    },
})

export default SignIn;