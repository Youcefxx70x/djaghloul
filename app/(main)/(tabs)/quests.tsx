import React, { useContext, useEffect, useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    FlatList,
    Animated,
    Easing,
    ViewStyle,
    SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { hp, wp } from '~/helpers/common';
import * as Progress from 'react-native-progress';
import { LinearGradient } from 'expo-linear-gradient';
import { MainContext } from '~/components/context/Context';
import { upserPoints } from '~/actions/upsertChallengeProgress';
import CustomAlert from '~/components/CustomAlert';

const CLAIM_KEY_10 = 'daily10min_claim_date';
const CLAIM_KEY_30 = 'daily30min_claim_date';
const CLAIM_KEY_PERFECT = 'daily_perfect_claim_date';
const CLAIM_KEY_POINTS = 'daily_points_claim_date';
const DAILY_POINTS_KEY = 'daily_points';
const PERFECT_LESSONS_KEY = 'daily_perfect_lessons';
const POINTS_TARGET = 200;

const dailyChallenges = [
    { id: '2', title: 'اقضِ 10 دقائق في التعلم', icon: require('@/assets/images/treasure chest.png'), points: 20 },
    { id: '4', title: 'اقضِ 30 دقيقة في التعلم', icon: require('@/assets/images/treasure chest.png'), points: 50 },
    { id: '3', title: 'أكمل 3 دروس مثالية', icon: require('@/assets/images/treasure chest.png'), points: 30 },
];

interface PulseCardProps {
    children: React.ReactNode;
    style: ViewStyle;
}

const PulseCard: React.FC<PulseCardProps> = ({ children, style }) => {
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        const pulse = Animated.sequence([
            Animated.timing(pulseAnim, {
                toValue: 1.03,
                duration: 1000,
                easing: Easing.ease,
                useNativeDriver: true,
            }),
            Animated.timing(pulseAnim, {
                toValue: 1,
                duration: 1000,
                easing: Easing.ease,
                useNativeDriver: true,
            })
        ]);

        Animated.loop(pulse).start();

        return () => {
            pulseAnim.stopAnimation();
        };
    }, []);

    return (
        <Animated.View
            style={[
                style,
                {
                    transform: [{ scale: pulseAnim }]
                }
            ]}
        >
            {children}
        </Animated.View>
    );
};

const ShimmerEffect = ({ progress = 1 }) => {
    const shimmerAnim = useRef(new Animated.Value(0)).current;
    const animationRef = useRef<Animated.CompositeAnimation | null>(null);

    useEffect(() => {
        const animate = () => {
            shimmerAnim.setValue(0);
            animationRef.current = Animated.timing(shimmerAnim, {
                toValue: 1,
                duration: 2500,
                useNativeDriver: true,
                easing: Easing.linear,
            });

            animationRef.current.start(({ finished }: { finished: boolean }) => {
                if (finished && animationRef.current) {
                    animate();
                }
            });
        };

        animate();

        return () => {
            if (animationRef.current) {
                animationRef.current.stop();
            }
            shimmerAnim.setValue(0);
        };
    }, [progress]);

    const translateX = shimmerAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [-wp(20), wp(80) * progress],
    });

    return (
        <Animated.View
            style={[
                StyleSheet.absoluteFillObject,
                {
                    transform: [{ translateX }],
                    backgroundColor: 'rgba(255, 255, 255, 0.3)',
                    width: wp(20),
                    height: hp(6),
                    left: 0,
                }
            ]}
        />
    );
};

export default function DailyChallengesScreen() {
    const { counter, questCounter, refetch, data, dailyPoints, setDailyPoints } = useContext(MainContext);
    const [claimed10, setClaimed10] = useState(false);
    const [claimed30, setClaimed30] = useState(false);
    const [claimedPerfectLessons, setClaimedPerfectLessons] = useState(false);
    const [claimedPoints, setClaimedPoints] = useState(false);
    const [pending, setPending] = useState(false);
    const [currentPoints, setCurrentPoints] = useState(0);
    const [perfectLessons, setPerfectLessons] = useState(0);
    const [showAlert, setShowAlert] = useState(false);
    const [alertPoints, setAlertPoints] = useState(0);

    // Load daily points and check if it's a new day
    useEffect(() => {
        const loadDailyData = async () => {
            const today = new Date().toDateString();
            const lastDate = await AsyncStorage.getItem('last_points_date');
            
            // Get all values at once
            const [savedPerfectClaim, savedPointsClaim, savedPerfectLessons, saved10, saved30] = await Promise.all([
                AsyncStorage.getItem(CLAIM_KEY_PERFECT),
                AsyncStorage.getItem(CLAIM_KEY_POINTS),
                AsyncStorage.getItem(PERFECT_LESSONS_KEY),
                AsyncStorage.getItem(CLAIM_KEY_10),
                AsyncStorage.getItem(CLAIM_KEY_30)
            ]);

            if (lastDate !== today) {
                // Reset all values at once
                const resetValues: [string, string][] = [
                    ['last_points_date', today],
                    [CLAIM_KEY_PERFECT, ''],
                    [CLAIM_KEY_POINTS, ''],
                    [PERFECT_LESSONS_KEY, '0'],
                    [CLAIM_KEY_10, ''],
                    [CLAIM_KEY_30, '']
                ];
                
                await AsyncStorage.multiSet(resetValues);
                
                // Reset all states at once
                setClaimedPerfectLessons(false);
                setClaimedPoints(false);
                setPerfectLessons(0);
                setClaimed10(false);
                setClaimed30(false);
            } else {
                // Set all states at once
                setClaimedPerfectLessons(savedPerfectClaim === today);
                setClaimedPoints(savedPointsClaim === today);
                setPerfectLessons(Number(savedPerfectLessons || '0'));
                setClaimed10(saved10 === today);
                setClaimed30(saved30 === today);
            }
        };

        loadDailyData();
    }, []);

    const handleClaim = async (
        type: 'minutes' | 'perfect',
        required: number,
        points: number,
        claimKey: string,
        setClaimed: (b: boolean) => void
    ) => {
        let canClaim = false;
        
        if (type === 'minutes') {
            const minutes = Math.floor(questCounter);
            canClaim = minutes >= required;
        } else if (type === 'perfect') {
            const savedPerfectLessons = await AsyncStorage.getItem(PERFECT_LESSONS_KEY);
            const perfectLessonsCount = Number(savedPerfectLessons || '0');
            canClaim = perfectLessonsCount >= required;
            
            // Double check if already claimed today
            const today = new Date().toDateString();
            const savedClaim = await AsyncStorage.getItem(claimKey);
            if (savedClaim === today) {
                return;
            }
        }

        if (!canClaim) return;

        setPending(true);
        try {
            await upserPoints(points);
            const today = new Date().toDateString();
            await AsyncStorage.setItem(claimKey, today);
            setClaimed(true);
            // Update daily points when claiming rewards
            await setDailyPoints(dailyPoints + points);
            setAlertPoints(points);
            setShowAlert(true);
        } catch (e) {
            console.error(e);
        } finally {
            await refetch();
            setPending(false);
        }
    };

    const handlePointsClaim = async () => {
        if (dailyPoints < POINTS_TARGET || claimedPoints || pending) return;

        setPending(true);
        try {
            await upserPoints(50);
            await AsyncStorage.setItem(CLAIM_KEY_POINTS, new Date().toDateString());
            setClaimedPoints(true);
            // Update daily points when claiming 200 points reward
            await setDailyPoints(dailyPoints + 50);
            setAlertPoints(50);
            setShowAlert(true);
        } catch (e) {
            console.error(e);
        } finally {
            await refetch();
            setPending(false);
        }
    };

    const renderChallenge = ({ item }: { item: typeof dailyChallenges[0] }) => {
        const minutes = Math.floor(questCounter);
        let progress = 0;
        let isCompleted = false;
        let isClaimed = false;

        switch (item.id) {
            case '2':
                progress = Math.min(questCounter / 10, 1);
                isCompleted = minutes >= 10;
                isClaimed = claimed10;
                break;
            case '4':
                progress = Math.min(questCounter / 30, 1);
                isCompleted = minutes >= 30;
                isClaimed = claimed30;
                break;
            case '3':
                progress = Math.min(perfectLessons / 3, 1);
                isCompleted = perfectLessons >= 3;
                isClaimed = claimedPerfectLessons;
                break;
        }

        return (
            <PulseCard style={styles.challengeCard}>
                <LinearGradient
                    colors={isClaimed ? ['#90EE90', '#98FB98'] : ['#FFFFFF', '#F5F5F5']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.cardGradient}
                >
                    <View style={styles.cardHeader}>
                        <Image source={item.icon} style={[
                            styles.cardIcon,
                            isClaimed && { tintColor: '#228B22' }
                        ]} />
                        <Text style={[
                            styles.cardTitle,
                            isClaimed && { color: '#228B22' }
                        ]}>{item.title}</Text>
                    </View>

                    <View style={styles.progressContainer}>
                        <View style={styles.progressBarWrapper}>
                            <Progress.Bar
                                progress={progress}
                                width={wp(80)}
                                color={isCompleted ? "#58CC02" : "#FF8C00"}
                                unfilledColor={isClaimed ? "#E8F5E9" : "#eee"}
                                height={hp(6)}
                                borderRadius={wp(3)}
                                borderWidth={0}
                                style={styles.progressBar}
                            />
                            
                            <View style={[styles.progressBarOverlay, { width: wp(80) * progress }]}>
                                <ShimmerEffect progress={progress} />
                            </View>
                            <View style={styles.progressTextOverlay}>
                                <Text style={[
                                    styles.progressText, 
                                    isCompleted && styles.completedText,
                                    { color: 'white' }
                                ]}>
                                    {isCompleted ? "مكتمل" : 
                                        item.id === '3' ? 
                                        `${perfectLessons}/3 دروس` :
                                        `${minutes}/${item.id === '2' ? '10' : '30'} دقائق`}
                                </Text>
                            </View>
                        </View>
                    </View>

                    <TouchableOpacity
                        style={[
                            styles.claimButton,
                            (!isCompleted ) && styles.buttonDisabled,
                            isClaimed && styles.claimedButton
                        ]}
                        disabled={!isCompleted || isClaimed || pending}
                        onPress={() => handleClaim(
                            item.id === '3' ? 'perfect' : 'minutes',
                            item.id === '2' ? 10 : item.id === '4' ? 30 : 3,
                            item.points,
                            item.id === '2' ? CLAIM_KEY_10 : item.id === '4' ? CLAIM_KEY_30 : CLAIM_KEY_PERFECT,
                            item.id === '2' ? setClaimed10 : item.id === '4' ? setClaimed30 : setClaimedPerfectLessons
                        )}
                    >
                        <View style={styles.claimButtonContent}>
                            <Image 
                                source={require('@/assets/icons/flash.png')} 
                                style={[
                                    styles.flashIcon,
                                    isClaimed && { tintColor: '#228B22' }
                                ]} 
                            />
                            <Text style={[
                                styles.claimButtonText,
                                isClaimed && { color: '#228B22' }
                            ]}>
                                {isClaimed ? 'تم الاستلام اليوم' : `احصل على ${item.points} نقطة`}
                            </Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>
            </PulseCard>
        );
    };

    return (
        <SafeAreaView style={{flex:1}}>
        <View style={styles.container}>
            <LinearGradient
                colors={['#FFA500', '#FFA500']}
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.header}
            >
                <View style={styles.headerContent}>
                    <Image 
                        source={require('@/assets/images/Target with money and a gold cup representing success.png')} 
                        style={styles.headerImage}
                    />
                    <View style={styles.headerTextContainer}>
                        <Text style={styles.headerTitle}>المسابقات اليومية</Text>
                        <Text style={styles.headerSubtitle}>احصل على مكافآت متنوعة</Text>
                    </View>
                </View>

                {/* Redesigned 200 points challenge card to match other challenge cards */}
                <PulseCard style={styles.challengeCard}>
                    <LinearGradient
                        colors={claimedPoints ? ['#90EE90', '#98FB98'] : ['#FFFFFF', '#F5F5F5']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.cardGradient}
                    >
                        <View style={styles.cardHeader}>
                            <Image 
                                source={require('@/assets/icons/flash.png')} 
                                style={[
                                    styles.cardIcon,
                                    claimedPoints && { tintColor: '#228B22' }
                                ]}
                            />
                            <Text style={[
                                styles.cardTitle,
                                claimedPoints && { color: '#228B22' }
                            ]}>احصل على 200 نقطة</Text>
                        </View>

                        <View style={styles.progressContainer}>
                            <View style={styles.progressBarWrapper}>
                                <Progress.Bar
                                    progress={Math.min(dailyPoints / POINTS_TARGET, 1)}
                                    width={wp(80)}
                                    color={dailyPoints >= POINTS_TARGET ? "#58CC02" : "#FF8C00"}
                                    unfilledColor={claimedPoints ? "#E8F5E9" : "#eee"}
                                    height={hp(6)}
                                    borderRadius={wp(3)}
                                    borderWidth={0}
                                    style={styles.progressBar}
                                />
                                <View style={[styles.progressBarOverlay, { width: wp(80) * Math.min(dailyPoints / POINTS_TARGET, 1) }]}> 
                                    <ShimmerEffect progress={Math.min(dailyPoints / POINTS_TARGET, 1)} />
                                </View>
                                <View style={styles.progressTextOverlay}>
                                    <Text style={[
                                        styles.progressText,
                                        dailyPoints >= POINTS_TARGET && styles.completedText,
                                        { color: 'white' }
                                    ]}>
                                        {claimedPoints ? "مكتمل" : 
                                            dailyPoints >= POINTS_TARGET ? "اضغط للمطالبة بالنقاط" : 
                                            `${dailyPoints}/200`}
                                    </Text>
                                </View>
                            </View>
                        </View>

                        <TouchableOpacity
                            style={[
                                styles.claimButton,
                                (dailyPoints < POINTS_TARGET || claimedPoints || pending) && styles.buttonDisabled,
                                claimedPoints && styles.claimedButton
                            ]}
                            disabled={dailyPoints < POINTS_TARGET || claimedPoints || pending}
                            onPress={handlePointsClaim}
                        >
                            <View style={styles.claimButtonContent}>
                                <Image 
                                    source={require('@/assets/icons/flash.png')} 
                                    style={[
                                        styles.flashIcon,
                                        claimedPoints && { tintColor: '#228B22' }
                                    ]} 
                                />
                                <Text style={[
                                    styles.claimButtonText,
                                    claimedPoints && { color: '#228B22' }
                                ]}>
                                    {claimedPoints ? 'تم الاستلام اليوم' : `احصل على 50 نقطة`}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    </LinearGradient>
                </PulseCard>
            </LinearGradient>

            <View style={styles.challengesList}>
                <FlatList
                    data={dailyChallenges}
                    renderItem={renderChallenge}
                    keyExtractor={(item) => item.id}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.listContent}
                />
            </View>

            <CustomAlert 
                visible={showAlert}
                points={alertPoints}
                onClose={() => setShowAlert(false)}
            />
        </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        paddingTop: hp(2),
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
    },
    headerContent: {
        flexDirection: "row",
        alignItems: "center",
        height: hp(20),
        justifyContent: "space-around",
    },
    headerImage: {
        resizeMode: 'contain',
        width: '35%',
        height: '80%',
        borderRadius: 100,
      
    },
    headerTextContainer: {
        paddingHorizontal: hp(1),
        flexDirection: "column",
        alignItems: "flex-end",
        height: hp(15),
        width: wp(50),
        justifyContent: "center",
    },
    headerTitle: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: 30,
        color: 'white',
    },
    headerSubtitle: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: 18,
        color: 'white',
    },
    statsCard: {
        borderRadius: 20,
    },
    statsCardContent: {
        height: hp(16),
        borderRadius: 19,
        justifyContent: "space-around",
        flexDirection: "column",
        alignItems: 'center',
    },
    statsRow: {
        width: '100%',
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: wp(4),
    },
    statsValue: {
        width: wp(9),
        height: hp(5),
        textAlign: "left",
        fontFamily: 'Lalezar_400Regular',
        fontSize: 19,
        color: 'orange',
    },
    statsLabel: {
        textAlign: "right",
        fontFamily: 'Lalezar_400Regular',
        fontSize: 22,
        color: 'white',
    },
    statsProgressBar: {
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
        elevation: 2,
        zIndex: 0,
    },
    challengesList: {
        flex: 1,
        paddingHorizontal: wp(1),
  
    },
    listContent: {
        paddingVertical: hp(2),
        paddingBottom:hp(10),
        
    },
    challengeCard: {
        alignSelf: 'center',
        width: '92%',
        borderRadius: wp(4),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: hp(0.5) },
        shadowOpacity: 0.1,
        shadowRadius: wp(2),
        elevation: 4,
        overflow: 'hidden',
        marginBottom:hp(2),
    },
    cardGradient: {
        padding: wp(4),
        borderRadius: wp(4),
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: hp(1),
        
    },
    cardIcon: {
        width: wp(11),
        height: hp(6),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: hp(0.25) },
        shadowOpacity: 0.2,
        shadowRadius: wp(1),
    },
    cardTitle: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: hp(2.8),
        color: '#FF8C00',
        textAlign: 'right',
        flex: 1,
        marginRight: wp(3),
    },
    progressContainer: {
        alignItems: 'center',
        marginBottom: hp(1),
        position: 'relative',
        width: '100%',
        justifyContent: 'center',
    },
    progressBarWrapper: {
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderRadius: wp(3),
    },
    progressBar: {
        marginBottom: hp(1),
        zIndex: 0,
    },
    progressBarOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        zIndex: 1,
    },
    progressTextOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    progressText: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: hp(2.2),
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
    completedText: {
        color: 'white',
    },
    claimButton: {
        height: hp(6),
        backgroundColor: '#58CC02',
        borderRadius: wp(3),
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonDisabled: {
        backgroundColor: '#ccc',
    },
    claimButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    flashIcon: {
        width: wp(6),
        height: wp(6),
        marginRight: wp(2),
        tintColor: 'white',
    },
    claimButtonText: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: hp(2.4),
        color: 'white',
        textAlign: 'center',
    },
    progressBarContainer: {
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderRadius: 6,
        width: wp(80),
        alignSelf: 'center',
    },
    statsTextOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2,
    },
    statsValueInBar: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: hp(2.4),
        color: 'white',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
    claimText: {
        color: '#58CC02',
        fontSize: hp(2.2),
        fontWeight: 'bold',
    },
    claimedButton: {
        backgroundColor: '#90EE90',
    },
});






