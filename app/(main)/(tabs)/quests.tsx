import React, { useContext, useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    FlatList,
    Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { hp, wp } from '~/helpers/common';
import * as Progress from 'react-native-progress';
import { LinearGradient } from 'expo-linear-gradient';
import { MainContext } from '~/components/context/Context';
import { upserPoints } from '~/actions/upsertChallengeProgress';
import HeaderBar from '~/components/HeaderBar';

const CLAIM_KEY_10 = 'daily10min_claim_date';
const CLAIM_KEY_30 = 'daily30min_claim_date';

const dailyChallenges = [
    { id: '2', title: 'اقضِ 10 دقائق في التعلم', icon: require('@/assets/images/treasure chest.png') },
    { id: '4', title: 'اقضِ 30 دقيقة في التعلم', icon: require('@/assets/images/treasure chest.png') },

    { id: '3', title: 'أكمل 3 دروس مثالية', icon: require('@/assets/images/treasure chest.png') },

];

export default function DailyChallengesScreen() {
    const { counter,refetch } = useContext(MainContext);

    const [claimed10, setClaimed10] = useState(false);
    const [claimed30, setClaimed30] = useState(false);
    const [pending, setPending] = useState(false);

    // On mount: load both claim dates
    useEffect(() => {
        (async () => {
            const today = new Date().toDateString();
            const saved10 = await AsyncStorage.getItem(CLAIM_KEY_10);
            const saved30 = await AsyncStorage.getItem(CLAIM_KEY_30);

            setClaimed10(saved10 === today);
            setClaimed30(saved30 === today);
        })();
    }, []);

    // Generic claim handler
    const handleClaim = async (
        minutesRequired: number,
        points: number,
        claimKey: string,
        setClaimed: (b: boolean) => void
    ) => {
        const minutes = Math.floor(counter);
        if (minutes < minutesRequired) return;

        setPending(true);
        try {
            await upserPoints(points);
            const today = new Date().toDateString();
            await AsyncStorage.setItem(claimKey, today);
            setClaimed(true);
            Alert.alert('مبروك!', `لقد ربحت ${points} نقطة 🎉`);
        } catch (e) {
            console.error(e);
            Alert.alert('خطأ', 'حدث خطأ أثناء إضافة النقاط.');
        } finally {
            await refetch();
            setPending(false);
        }
    };

    const renderChallenge = ({ item }: { item: typeof dailyChallenges[0] }) => {
        // 10-minute challenge
        if (item.id === '2') {
            const minutes = Math.floor(counter);
            const progress = Math.min(counter / 10, 1);
            return (
                <View style={styles.challengeCard}>
                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                        <Text
                            style={[
                                styles.challengeTitle,
                                minutes > 10 && { color: '#58CC02' }
                            ]}
                        >
                            {minutes > 10 ? "مكتمل" : `${minutes}/ 10 دقائق`}
                        </Text>
                        <Text style={styles.challengeTitle}>{item.title}</Text>


                    </View>
                    <View style={styles.row}>
                        <Image source={item.icon} style={styles.icon} />
                        <Progress.Bar
                            progress={progress}
                            width={wp(70)}
                            color={minutes < 10 ? "#FFD700" : "#58CC02"} unfilledColor="#eee"
                            height={hp(2)}
                            borderRadius={6}
                            borderWidth={0}
                        />
                    </View>
                    <TouchableOpacity
                        style={[styles.button, (minutes < 10 || claimed10) && styles.buttonDisabled]}
                        disabled={minutes < 10 || claimed10 || pending}
                        onPress={() => handleClaim(10, 20, CLAIM_KEY_10, setClaimed10)}
                    >
                        <Text style={styles.buttonText}>
                            {claimed10 ? 'تم الاستلام اليوم' : 'الحصول على النقاط'}
                        </Text>
                    </TouchableOpacity>
                </View>
            );
        }

        // 30-minute challenge
        if (item.id === '4') {
            const minutes = Math.floor(counter);
            const progress = Math.min(counter / 30, 1);
            return (
                <View style={styles.challengeCard}>
                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                        <Text
                            style={[
                                styles.challengeTitle,
                                minutes > 30 && { color: '#58CC02' }
                            ]}
                        >
                            {minutes > 30 ? "مكتمل" : `${minutes}/ 30 دقائق`}
                        </Text>

                        <Text style={styles.challengeTitle}>{item.title}</Text>
                    </View>
                    <View style={styles.row}>
                        <Image source={item.icon} style={styles.icon} />
                        <Progress.Bar
                            progress={progress}
                            width={wp(70)}
                            color={minutes < 30 ? "#FFD700" : "#58CC02"}
                            unfilledColor="#eee"
                            height={hp(2)}
                            borderRadius={6}
                            borderWidth={0}
                        />
                    </View>
                    <TouchableOpacity
                        style={[styles.button, (minutes < 30 || claimed30) && styles.buttonDisabled]}
                        disabled={minutes < 30 || claimed30 || pending}
                        onPress={() => handleClaim(30, 50, CLAIM_KEY_30, setClaimed30)}
                    >
                        <Text style={styles.buttonText}>
                            {claimed30 ? 'تم الاستلام اليوم' : 'الحصول على النقاط'}
                        </Text>
                    </TouchableOpacity>
                </View>
            );
        }

        // Other static challenges
        return (
            <View style={styles.challengeCard}>
                <Text style={styles.challengeTitle}>{item.title}</Text>
                <View style={styles.row}>
                    <Image source={item.icon} style={styles.icon} />
                    <Progress.Bar
                        progress={0.3}
                        width={wp(70)}
                        color="#58CC02"
                        unfilledColor="#eee"
                        height={hp(2)}
                        borderRadius={6}
                        borderWidth={0}
                    />
                </View>
            </View>
        );
    };

    return (
        <LinearGradient
            colors={['white', 'white', 'yellow']}
            start={{ x: 1, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{ flex: 1, paddingBottom: hp(5) }}
        >
            <View style={{ flex: 1 }}>

                <LinearGradient
                    colors={['#58CC02', '#FFA500']} // from orange to light orange
                    start={{ x: 1, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={{ padding: 15, paddingTop: hp(5), borderBottomLeftRadius: 40, borderBottomRightRadius: 40, }}
                >
                    <View style={{ flexDirection: "row", alignItems: "center", height: hp(20), justifyContent: "space-around" }}>
                        <Image source={require('@/assets/images/Target with money and a gold cup representing success.png')} style={styles.dailyHeaderImage} >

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
                <View style={{ flex: 1, paddingBottom: hp(4) }}>
                    <FlatList
                        data={dailyChallenges}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={styles.list}
                        renderItem={renderChallenge}
                    />
                </View>
            </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    list: { paddingHorizontal: wp(4), paddingTop: hp(2) },
    challengeCard: {
        backgroundColor: '#E6D8A0',
        borderRadius: 12,
        padding: wp(4),
        marginBottom: hp(1),
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    row: { flexDirection: 'row', alignItems: 'center', marginVertical: hp(1) },
    icon: { width: wp(14), height: wp(15), marginRight: wp(2) },
    challengeTitle: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: 18,
        color: '#333',
        textAlign: 'right',
    },
    dailyHeaderImage: {
        resizeMode: 'contain', width: '35%', height: '80%', borderRadius: 100,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    progressText: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: 14,
        color: '#333',
        marginTop: hp(1),
        textAlign: 'right',
    },
    button: {

        backgroundColor: '#58CC02',
        paddingVertical: hp(1),
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonDisabled: {
        backgroundColor: '#ccc',
    },
    buttonText: {
        color: 'white',
        fontFamily: 'Lalezar_400Regular',
        fontSize: 16,
    },
});






