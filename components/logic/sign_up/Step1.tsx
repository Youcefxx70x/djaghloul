import { Alert, StyleSheet, View, Text, Image, TouchableOpacity, StatusBar } from 'react-native';
import { useState, useEffect, SetStateAction, useContext } from 'react'
import { AntDesign } from "@expo/vector-icons";
import Fontisto from "@expo/vector-icons/Fontisto";
import Input from "../../../components/input";
import { supabase } from '~/lib/supabase'
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '~/components/ui/button';
import LottieView from 'lottie-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useRouter } from 'expo-router';
import { AuthContext } from '~/components/guard/SessionProvider';
import { Session } from '@supabase/supabase-js';
import { hp, wp } from '~/helpers/common';
import ScreenWrapper from '~/components/ScreenWrapper';
import HeaderBar from '~/components/HeaderBar';

const Step1 = ({ setStep, session }: { setStep: any, session?: Session }) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [passwordConf, setPasswordConf] = useState('')
    const [loading, setLoading] = useState(false)



    useEffect(() => {
        if (session) {
            setStep(1)
        }
    }, [])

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
        <SafeAreaView style={{ paddingHorizontal:wp(5) ,backgroundColor:'white', paddingTop:hp(1)}}>

            <View>
                <HeaderBar first={<TouchableOpacity onPress={() => router.back()}>
                    <AntDesign name="arrowleft" size={24} color="black" />
                </TouchableOpacity>}
                    middle={undefined} last={undefined}></HeaderBar>
                {/* Snail Image */}
                <LottieView
                    source={require('../../../assets/lotties/book.json')}
                    autoPlay
                    loop
                    style={styles.lottie} />

                {/* Title */}
                <Text style={styles.title}>Create a new Account</Text>

                {/* Input Fields */}
                <Text style={styles.label}>Enter your Full Name</Text>
                <Input
                    placeholder="Full Name"
                    icon={
                        <AntDesign name="user" size={24} color="black" style={{ paddingRight: wp(2) }} />
                    }
                />
                <Text style={styles.label}>Enter your Email address</Text>
                <Input
                    placeholder="Email"
                    icon={
                        <Fontisto name="email" size={24} color="black" style={{ paddingRight: wp(2) }} />
                    }
                    onChangeText={(text: string) => setEmail(text)}
                    value={email}
                    autoCapitalize={'none'}


                />
                <Text style={styles.label}>Enter your Password</Text>
                <Input
                    placeholder="Password"
                    icon={<AntDesign name="lock" size={24} color="black" style={{ paddingRight: wp(2) }} />}
                    onChangeText={(text: string) => setPassword(text)}
                    value={password}
                    secureTextEntry={true}
                    autoCapitalize={'none'}



                />
                <Text style={styles.label}>Confirme your Password</Text>
                <Input
                    placeholder="Confirme Password"
                    icon={<AntDesign name="lock" size={24} color="black" style={{ paddingRight: wp(2) }} />}
                    onChangeText={(text: string) => setPasswordConf(text)}
                    value={passwordConf}
                    secureTextEntry={true}
                    autoCapitalize={'none'}

                />
                {/* Register Button */}
                <Button style={{alignSelf:"center",height:hp(7),width:wp(70), paddingTop:hp(1.5), borderRadius:20, borderWidth:1}} variant="primary" onPress={() => { signUpWithEmail() }} disabled={loading} >
                    <Text className='font-lalezar text-2xl'>Register</Text>
                </Button>
            </View>
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({

    lottie: {
        width: 200,
        height: 200,
        alignSelf: 'center',
       

    },

    snailImage: {
        width: wp(30),
        height: hp(15),
       
    },
    title: {
        color: "#333333", // Changed to a black close to grey
        fontSize: hp(3),
        fontWeight: "bold",
        textAlign: "center", // Changed alignment to start
        marginBottom: hp(4),
        marginLeft: wp(5),
    },
    label: {
        fontSize: hp(1.8),
        fontWeight: "bold",
        textAlign: "left", // Changed alignment to start
        marginLeft: wp(2),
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
        alignSelf: "center",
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
    },
    registerText: {
        color: "white",
        fontSize: hp(2.2),
        fontWeight: "bold",
    },
    backButton: {
        position: 'absolute',
        top: 10,
        left: 10,
        zIndex: 1,
        backgroundColor: 'white',
        borderRadius: 50,
        padding: 10,
        elevation: 5,
    },
});

export default Step1;
