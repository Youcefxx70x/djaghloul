import React, { useRef, useEffect, useCallback } from 'react';
import { ScrollView, View, Text, StyleSheet, Image, TouchableOpacity, FlatList, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from "expo-router";
import { AntDesign, Feather } from "@expo/vector-icons";
import HeaderBar from '@/components/HeaderBar';
import {
    Table,
    TableHeader,
    TableBody,
    TableFooter,
    TableCaption,
    TableRow,
    TableHead,
    TableData,
} from "@/components/ui/table";
import { LinearGradient } from 'expo-linear-gradient';

import { hp, wp } from '@/helpers/common';
import MainContainer from '~/components/main/MainContainer';
import { cn } from '~/lib/utils';
import { ImageBackground } from 'react-native';
import useGet from '~/db/useGet';
import { getTopTenUsers } from '~/db/queries';
import { MainContext } from '~/components/context/Context';
import { useContext } from 'react';
import LoadingLottie from '~/components/anim/LoadingLottie';
import { Button } from '~/components/ui/button';
import { supabase } from '~/lib/supabase';

interface User {
    user_id: string;
    points: number;
    user_name: string;
    profiles: {
        username?: string;
        avatar_url?: string;
    };
}

interface RankingItem {
    type: 'user' | 'separator' | 'regular';
    data: User;
    rank: number;
    isCurrentUser: boolean;
}

const podiumData = [
    { rank: 2, name: 'Mouh', points: '875', color: '#FF4D4F', avatar: require('@/assets/images/fille.png') },
    { rank: 1, name: 'Youcef', points: '1000', color: '#40C9FF', avatar: require('@/assets/images/garcon 2.png') },
    { rank: 3, name: 'Mondher', points: '566', color: '#58CC02', avatar: require('@/assets/images/fille 2.png') },
];

const tableData = [
    { medal: '🥇', name: 'Youcef', points: '1000' },
    { medal: '🥈', name: 'grid moundherrr', points: '875' },
    { medal: '🥉', name: 'Mondher', points: '566' },
    { medal: '4', name: 'Unknown', points: '500' },
    { medal: '5', name: 'Unknown', points: '423' },

];

interface AnimatedRowProps {
    children: React.ReactNode;
    isCurrentUser: boolean;
}

const AnimatedRow: React.FC<AnimatedRowProps> = ({ children, isCurrentUser }) => {
    const translateY = useRef(new Animated.Value(0)).current;
    const scale = useRef(new Animated.Value(1)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    const rotate = useRef(new Animated.Value(0)).current;
    const isAnimating = useRef(false);

    const startAnimation = useCallback(() => {
        if (isAnimating.current) return;
        isAnimating.current = true;

        // Reset values
        translateY.setValue(0);
        scale.setValue(1);
        opacity.setValue(0);
        rotate.setValue(0);

        // Combined animations using Animated.parallel
        Animated.parallel([
            // Floating animation
            Animated.loop(
                Animated.sequence([
                    Animated.spring(translateY, {
                        toValue: -2,
                        useNativeDriver: true,
                        damping: 9,
                        mass: 0.8,
                        stiffness: 50,
                    }),
                    Animated.spring(translateY, {
                        toValue: 0,
                        useNativeDriver: true,
                        damping: 3,
                        mass: 0.8,
                        stiffness: 100,
                    })
                ])
            ),
            // Scale animation
            Animated.loop(
                Animated.sequence([
                    Animated.spring(scale, {
                        toValue: 1.02,
                        useNativeDriver: true,
                        damping: 5,
                        mass: 0.8,
                        stiffness: 50,
                    }),
                    Animated.spring(scale, {
                        toValue: 1,
                        useNativeDriver: true,
                        damping: 5,
                        mass: 0.8,
                        stiffness: 50,
                    })
                ])
            ),
            // Rotation animation
            Animated.loop(
                Animated.sequence([
                    Animated.timing(rotate, {
                        toValue: 0.5,
                        duration: 2000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(rotate, {
                        toValue: -0.5,
                        duration: 2000,
                        useNativeDriver: true,
                    })
                ])
            ),
            // Fade in and glow effect
            Animated.sequence([
                // Initial fade in
                Animated.timing(opacity, {
                    toValue: 0.4,
                    duration: 300,
                    useNativeDriver: true,
                }),
                // Start glow loop
                Animated.loop(
                    Animated.sequence([
                        Animated.timing(opacity, {
                            toValue: 0.7,
                            duration: 1200,
                            useNativeDriver: true,
                        }),
                        Animated.timing(opacity, {
                            toValue: 0.3,
                            duration: 1200,
                            useNativeDriver: true,
                        })
                    ])
                )
            ])
        ]).start();
    }, []);

    useEffect(() => {
        if (isCurrentUser) {
            // Delay animation start to improve initial render performance
            const timer = setTimeout(() => {
                startAnimation();
            }, 500);

            return () => {
                clearTimeout(timer);
                isAnimating.current = false;
            };
        }
    }, [isCurrentUser, startAnimation]);

    if (!isCurrentUser) {
        return <View style={styles.rankRow}>{children}</View>;
    }

    const spin = rotate.interpolate({
        inputRange: [-1, 1],
        outputRange: ['-1deg', '1deg']
    });

    return (
        <View style={[styles.rankRowContainer]}>
            <Animated.View 
                style={[
                    styles.rankRow,
                    styles.currentUserRow,
                    {
                        transform: [
                            { translateY },
                            { scale },
                            { rotate: spin }
                        ]
                    }
                ]}
            >
                <Animated.View 
                    style={[
                        styles.animatedOverlay,
                        { opacity }
                    ]} 
                />
                <LinearGradient
                    colors={['transparent', 'rgba(34, 197, 94, 0.1)', 'transparent']}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                    style={styles.shine}
                />
                {children}
            </Animated.View>
        </View>
    );
};

export default function LeaderBoard() {
    const { data, isLoading, refetch } = useContext(MainContext);
    const [userId, setUserId] = React.useState<string | null>(null);
    const flatListRef = React.useRef<FlatList>(null);
    const userItemIndex = React.useRef<number>(-1);

    // Get the current user's ID on component mount
    React.useEffect(() => {
        const getCurrentUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            setUserId(session?.user?.id || null);
        };
        getCurrentUser();
    }, []);

    React.useEffect(() => {
        // Scroll to user's position after a short delay to ensure the list is rendered
        if (userItemIndex.current > 4 && flatListRef.current) {
            setTimeout(() => {
                flatListRef.current?.scrollToIndex({
                    index: userItemIndex.current,
                    animated: true,
                    viewPosition: 0.5
                });
            }, 500);
        }
    }, [data]);

    if (!data || isLoading || !userId) {
        return (<LoadingLottie />)
    }

    if (!data[6]) {
        return (
            <View className="flex-1 items-center justify-center">
                <Text className="text-lg font-bold">No data available</Text>
                <Button onPress={refetch}>Refresh</Button>
            </View>
        );
    }

    const { topUsers } = data[6];
    const currentUser = [data[6].user, data[6].userRank];
    const top3 = topUsers.length >= 3 ? topUsers.slice(0, 3) : topUsers;
    
    // Prepare data for FlatList
    const isUserInTop5 = topUsers.some((user: User) => user.user_id === userId);
    let listData: RankingItem[] = topUsers.map((user: User, index: number) => ({
        type: user.user_id === userId ? 'user' : 'regular',
        data: user,
        rank: index + 1,
        isCurrentUser: user.user_id === userId
    }));

    // Add current user's position if not in top 5
    if (!isUserInTop5 && currentUser[0]) {
        listData = [
            ...listData,
            { type: 'separator', data: null as any, rank: 0, isCurrentUser: false },
            { 
                type: 'user',
                data: currentUser[0],
                rank: currentUser[1],
                isCurrentUser: true
            }
        ];
        userItemIndex.current = listData.length - 1;
    } else {
        // Find user's index in top 5
        userItemIndex.current = listData.findIndex(item => item.data.user_id === userId);
    }

    const handleScrollToIndexFailed = (info: { index: number, highestMeasuredFrameIndex: number, averageItemLength: number }) => {
        setTimeout(() => {
            flatListRef.current?.scrollToIndex({
                index: info.index,
                animated: true,
                viewPosition: 0.5
            });
        }, 500);
    };

    const renderItem = ({ item }: { item: RankingItem }) => {
        if (item.type === 'separator') {
            return (
                <View style={styles.separator}>
                    <View style={styles.separatorLine} />
                    <View style={styles.separatorDots}>
                        <View style={styles.dot} />
                        <View style={styles.dot} />
                        <View style={styles.dot} />
                    </View>
                    <View style={styles.separatorLine} />
                </View>
            );
        }

        const isTop3 = item.rank <= 3;
        const isCurrentUser = item.data.user_id === userId;

        return (
            <AnimatedRow isCurrentUser={isCurrentUser}>
                {/* Rank Medal/Number */}
                <View style={styles.rankIndicator}>
                    <Text style={[
                        styles.rankText,
                        isTop3 ? styles.topThreeText : styles.normalRankText,
                        isCurrentUser && styles.currentUserText
                    ]}>
                        {item.rank <= 5 ? tableData[item.rank - 1].medal : item.rank}
                    </Text>
                </View>

                {/* User Info */}
                <View style={styles.userInfo}>
                    <Image 
                        source={{ uri: item.data.profiles.avatar_url }} 
                        style={[styles.smallAvatar, isCurrentUser && styles.currentUserAvatar]}
                    />
                    <Text style={[
                        styles.username,
                        isTop3 ? styles.topThreeText : styles.normalRankText,
                        isCurrentUser && styles.currentUserText
                    ]}>
                        {item.data.profiles.username || item.data.user_name}
                    </Text>
                    {isCurrentUser && (
                        <View style={styles.youBadge}>
                            <Text style={styles.youBadgeText}>أنت</Text>
                        </View>
                    )}
                </View>

                {/* Points */}
                <View style={styles.pointsContainer}>
                    <Text style={[styles.pointsText, isCurrentUser && styles.currentUserPoints]}>
                        {item.data.points}
                    </Text>
                </View>
            </AnimatedRow>
        );
    };

    return (
        <LinearGradient
            colors={['white', "white", "white", '#FEC701']}
            start={{ x: 1, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ flex: 1 }}
        >
            <SafeAreaView style={styles.container}>
                {/* Podium Section */}
                <LinearGradient
                    colors={['gold', "purple", '#DB8BF8']}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={styles.podiumGradient}
                >
                    <View style={styles.podiumHeader}>
                        <Image 
                            source={require('@/assets/images/tartib.png')} 
                            style={styles.dailyHeaderImage} 
                        />
                        <View style={styles.titleContainer}>
                            <Text style={styles.mainTitle}>لوحة المتصدرين</Text>
                            <Text style={styles.subTitle}>جد ترتيبك بين المستخدمين</Text>
                        </View>
                    </View>

                    <View style={styles.podiumContainer}>
                        {top3.map((p: User, index: number) => {
                            const isCurrentUser = p.user_id === userId;
                            return (
                                <View
                                    key={index}
                                    style={[
                                        styles.podiumStep,
                                        {
                                            backgroundColor: index === 0 ? "#40C9FF" : index === 1 ? "#FF4D4F" : "#58CC02",
                                            height: index === 0 ? hp(23) : index === 1 ? hp(18) : hp(13),
                                            alignItems: 'center',
                                            justifyContent: 'flex-end',
                                            paddingBottom: hp(1),
                                        },
                                    ]}
                                >
                                    {/* Avatar */}
                                    <Image source={{ uri: p.profiles.avatar_url }} style={styles.avatar} />
                                    {/* Username */}
                                    {isCurrentUser && (
                                        <View style={{
                                            backgroundColor: '#FEC701',
                                            paddingHorizontal: wp(2),
                                            paddingVertical: hp(0.3),
                                            borderRadius: wp(2),
                                            
                                        }}>
                                            <Text style={{
                                                fontFamily: 'Lalezar_400Regular',
                                                fontSize: hp(1.5),
                                                color: '#000',
                                            }}>أنت</Text>
                                        </View>
                                    )}
                                    <Text style={{
                                        fontFamily: 'Lalezar_400Regular',
                                        fontSize: hp(1.7),
                                        color: 'white',
                                        marginTop: hp(1),
                                        textAlign: 'center',
                                        maxWidth: wp(20),
                                        lineHeight: hp(2),
                                        textShadowColor: '#000',
                                        textShadowOffset: { width: 0, height: 1 },
                                        textShadowRadius: 2,
                                        opacity: 0.95,
                                    }} numberOfLines={1} ellipsizeMode="tail">
                                        {p.profiles.username || p.user_name}
                                    </Text>
                                    {/* Badge for current user */}
                                    
                                </View>
                            );
                        })}
                    </View>
                </LinearGradient>

                {/* Rankings List */}
                <View style={styles.listContainer}>
                    <FlatList
                        ref={flatListRef}
                        data={listData}
                        renderItem={renderItem}
                        keyExtractor={(item, index) => `${item.type}-${index}`}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.listContent}
                        onScrollToIndexFailed={handleScrollToIndexFailed}
                    />
                </View>
            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    podiumGradient: {
        borderBottomLeftRadius: wp(15),
        borderBottomRightRadius: wp(15),
        marginBottom: hp(2),
        paddingBottom: hp(2),
    },
    podiumHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        marginBottom: hp(2),
    },
    podiumContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'center',
        paddingHorizontal: wp(2),
    },
    listContainer: {
        flex: 1,
        paddingHorizontal: wp(3),
        paddingBottom: hp(8),
    },
    listContent: {
        paddingBottom: hp(2),
        gap: hp(0.5),
    },
    headerContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        marginBottom: hp(2),
        shadowColor: '#000',
    },
    titleContainer: {
        paddingHorizontal: wp(2),
        flexDirection: "column",
        alignItems: "flex-end",
        height: hp(15),
        width: wp(50),
        justifyContent: "center",
    },
    mainTitle: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: hp(3.5),
        color: '#FEC701',
        textShadowColor: '#000',
        textShadowOffset: { width: wp(0.5), height: hp(0.25) },
        textShadowRadius: wp(0.5),
    },
    subTitle: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: hp(2.2),
        color: 'white',
        textShadowColor: '#000',
        textShadowOffset: { width: wp(0.5), height: hp(0.25) },
        textShadowRadius: wp(0.5),
    },
    dailyHeaderImage: {
        resizeMode: 'contain',
        width: wp(35),
        height: hp(8),
        borderRadius: wp(25),
    },
    podiumStep: {
        width: wp(25),
        borderWidth: wp(0.3),
        borderRadius: wp(2),
        borderTopColor: '#FFE792',
        borderLeftColor: '#FFE792',
        borderRightColor: '#FFE792',
        marginHorizontal: wp(1),
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingBottom: hp(1),
        borderBottomColor: 'black',
        borderBottomWidth: wp(1.5),
    },
    avatar: {
        width: wp(12),
        height: wp(12),
        borderRadius: wp(6),
        position: 'absolute',
        resizeMode: 'center',
        top: -hp(2),
        backgroundColor: 'white',
    },
    rankNumber: {
        fontSize: hp(3),
        color: 'white',
        fontFamily: 'Lalezar_400Regular',
    },
    tableRow: {
        height: hp(7),
        marginBottom: hp(0.5),
    },
    medalCell: {
        fontSize: hp(2.5),
        maxWidth: '18%',
    },
    nameCell: {
        fontSize: hp(2.5),
        maxWidth: '56%',
    },
    pointsCell: {
        maxWidth: '26%',
        textAlign: 'center',
        fontFamily: 'Lalezar_400Regular',
    },
    pointsText: {
        fontSize: hp(2.5),
        color: 'black',
        textShadowColor: 'green',
        textShadowOffset: { width: wp(0.25), height: hp(0.12) },
        textShadowRadius: wp(0.25),
        fontFamily: 'Lalezar_400Regular',
    },
    footerText: {
        textAlign: 'center',
        fontFamily: "Lalezar_400Regular",
        fontSize: hp(2.5),
        color: 'black',
    },
    sectionTitle: {
        width: '100%',
        paddingVertical: hp(1),
        marginBottom: hp(2),
    },
    sectionTitleText: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: hp(2.5),
        color: '#333',
        textAlign: 'center',
    },
    rankingSection: {
        width: '100%',
        marginBottom: hp(2),
    },
    rankRowContainer: {
        shadowColor: '#22C55E',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        marginHorizontal: wp(2),
    },
    rankRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: wp(3),
        padding: wp(2),
        height: hp(8),
        borderWidth: 2,
        borderColor: '#E5E7EB',
        position: 'relative',
        overflow: 'hidden',
    },
    currentUserRow: {
        borderColor: '#22C55E',
        backgroundColor: '#F0FDF4',
        borderWidth: 3,
        borderStyle: 'solid',
        shadowColor: '#22C55E',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    firstPlace: {
        backgroundColor: '#40C9FF',
        borderColor: '#40C9FF',
    },
    secondPlace: {
        backgroundColor: '#FF4D4F',
        borderColor: '#FF4D4F',
    },
    thirdPlace: {
        backgroundColor: '#58CC02',
        borderColor: '#58CC02',
    },
    rankIndicator: {
        width: '15%',
        alignItems: 'center',
    },
    rankText: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: hp(2.5),
    },
    topThreeText: {
        color: 'black',
    },
    normalRankText: {
        color: '#333',
    },
    userInfo: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: wp(2),
    },
    smallAvatar: {
        width: wp(8),
        height: wp(8),
        borderRadius: wp(4),
        marginRight: wp(2),
        backgroundColor: 'white',
    },
    username: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: hp(2.2),
        color: '#333',
        flex: 1,
    },
    pointsContainer: {
        width: '25%',
        alignItems: 'center',
    },
    youBadge: {
        backgroundColor: '#FEC701',
        paddingHorizontal: wp(2),
        paddingVertical: hp(0.3),
        borderRadius: wp(2),
        marginLeft: wp(2),
    },
    youBadgeText: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: hp(1.5),
        color: '#000',
    },
    separator: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: hp(2),
        width: '100%',
    },
    separatorLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#E5E7EB',
    },
    separatorDots: {
        flexDirection: 'row',
        paddingHorizontal: wp(2),
    },
    dot: {
        width: wp(1.5),
        height: wp(1.5),
        borderRadius: wp(0.75),
        backgroundColor: '#9CA3AF',
        marginHorizontal: wp(0.5),
    },
    currentUserText: {
        color: '#166534',
        fontWeight: 'bold',
    },
    currentUserAvatar: {
        borderWidth: 2,
        borderColor: '#22C55E',
    },
    currentUserPoints: {
        color: '#166534',
        fontSize: hp(2.8),
        textShadowColor: '#22C55E',
        textShadowOffset: { width: wp(0.25), height: hp(0.12) },
        textShadowRadius: wp(0.5),
    },
    animatedOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#22C55E',
        borderRadius: wp(3),
    },
    shine: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        transform: [{ skewX: '-20deg' }],
    },
});
