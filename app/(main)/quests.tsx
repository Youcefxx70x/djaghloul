import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList, ImageBackground } from 'react-native';
import { router } from 'expo-router';
import { AntDesign, Feather } from '@expo/vector-icons';
import HeaderBar from '~/components/HeaderBar';
import MainContainer from '~/components/main/MainContainer';
import { hp, wp } from '~/helpers/common';
import * as Progress from 'react-native-progress';
import { LinearGradient } from 'expo-linear-gradient';


const dailyChallenges = [
    { id: '1', title: 'ابدأ حماسة جديدة', progress: '1/0', icon: require('../../assets/images/chest_nav.png') },
    { id: '2', title: 'اقضِ 10 دقائق في التعلم', progress: '10/0', icon: require('../../assets/images/chest_nav.png') },
    { id: '3', title: 'أكمل 3 دروس مثالية', progress: '3/0', icon: require('../../assets/images/chest_nav.png') },
];

export default function DailyChallengesScreen() {
    return (
        <LinearGradient
                colors={['white',"white", 'purple']} // from orange to light orange
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={{ flex: 1, paddingBottom: hp(5), }}
            >
        <View>
            <LinearGradient
                colors={['#58CC02', '#FFA500']} // from orange to light orange
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={{ padding: 15, paddingTop: hp(5), borderBottomLeftRadius: 40, borderBottomRightRadius: 40, }}
            >
                <View style={{ flexDirection: "row", alignItems: "center", height: hp(20), justifyContent: "space-around" }}>
                    <Image source={require('../../assets/images/Target with money and a gold cup representing success.png')} style={styles.dailyHeaderImage} >

                    </Image>
                    <View style={{ paddingHorizontal: hp(1), flexDirection: "column", alignItems: "flex-end", height: hp(15), width: wp(50), justifyContent: "center" }}>
                        <Text style={{ fontFamily: 'Lalezar_400Regular', fontSize: 30, color: 'white' }}>المسابقات الشهرية</Text>
                        <Text style={{ fontFamily: 'Lalezar_400Regular', fontSize: 18, color: 'white' }}>احصل على مكافآت متنوعة</Text>
                    </View>
                </View>
                <LinearGradient
                    colors={['black', 'purple']} // from orange to light orange
                    start={{ x: 1, y: 1 }}
                    end={{ x: 1, y: 0 }}
                    style={{ borderRadius: 20 }}
                >
                    <View style={{ height: hp(14), borderRadius: 19, justifyContent: "space-around", flexDirection: "column", }}>
                        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: wp(4) }}>
                            <Text style={{ textAlign: "right", fontFamily: 'Lalezar_400Regular', fontSize: 19, color: 'orange' }}>20/7</Text>
                            <Text style={{ textAlign: "left", fontFamily: 'Lalezar_400Regular', fontSize: 22, color: 'white' }}>احصل على 20 نقطة </Text>
                        </View>
                        <View style={{ alignItems: "center" }}>
                            <Progress.Bar
                                progress={0.3}
                                width={wp(80)}
                                color="#FF8C00"
                                unfilledColor="#eee"
                                height={hp(3)}
                                borderRadius={6}
                                style={{ shadowColor: 'black', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.2, shadowRadius: 1.41, elevation: 2 }}
                            />
                        </View>

                    </View>
                </LinearGradient>
            </LinearGradient>



            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: wp(4), }}>
                <Text style={{ marginTop: hp(4), textAlign: "right", fontFamily: 'Lalezar_400Regular', fontSize: 19, color: 'orange' }}>23 ساعة</Text>
                <Text style={{ marginTop: hp(4), textAlign: "left", fontFamily: 'Lalezar_400Regular', fontSize: 22, color: '#626262' }}>احصل على مكافآت يومية</Text>
            </View>
            <FlatList
                data={dailyChallenges}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <View style={styles.challengeCard}>

                        <Text style={{ fontFamily: 'Lalezar_400Regular', fontSize: 18, color: '#333', textAlign: 'right' }}>{item.title}</Text>

                        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                            <Image source={item.icon} style={{ width: wp(10), height: wp(10) }} />
                            <Progress.Bar
                                progress={0.3}
                                width={wp(70)}
                                color="#58CC02"
                                unfilledColor="#eee"
                                borderWidth={0}
                                height={hp(2)}
                                borderRadius={6}
                                style={{}}
                            />

                        </View>


                    </View>
                )}
            />
        </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    headerTitle: { fontFamily: 'Lalezar_400Regular', fontSize: 24, color: '#333' },

    list: { paddingHorizontal: wp(4), paddingTop: hp(2) },


    dailyHeaderImage: { resizeMode: 'contain', width: '35%', height: '80%', borderRadius: 100, },
    challengeCard: {
        backgroundColor: '#E6D8A0',
        borderRadius: 12,
        padding: wp(4),
        marginBottom: hp(3),
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,

    },

});
