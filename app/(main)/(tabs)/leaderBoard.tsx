
import { ScrollView, View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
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

const podiumBg = require('@/assets/images/ranking.jpg');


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

export default function LeaderBoard() {
    const {data,isLoading,refetch}=useContext(MainContext)

    if(!data || isLoading){
        return(<LoadingLottie/>)
    }

    if(data){
        console.log(data)
    }

    const topUsers = data[6].topUsers
    const top3=topUsers.slice(0,3)
    console.warn(topUsers)
    console.warn(typeof(topUsers))



    return (
        <LinearGradient
            colors={['white', "white", '#E2BA1D']} // from orange to light orange
            start={{ x: 1, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{ flex: 1, paddingBottom: hp(5), }}
        >
            <View>



                <View style={styles.container}>
                    <LinearGradient
                        colors={['gold', "#E2BA1D", 'purple']} // from orange to light orange
                        start={{ x: 1, y: 0 }}
                        end={{ x: 0, y: 0 }}
                        style={{ marginBottom:hp(2),borderBottomLeftRadius:40,borderBottomRightRadius:40}} 
                    >
                        <View style={{
                            paddingHorizontal: hp(2),
                            paddingTop: hp(6),
                            marginBottom: hp(2),
                            borderRadius: 40,
                            

                        }}>
                            <Text className='font-lalezar text-3xl text-center text-white'>LeaderBoard</Text>

                            <ImageBackground source={podiumBg} style={styles.podiumContainer} imageStyle={styles.podiumBackgroundImage}>
                                {top3.map((p:any,index:number) => (
                                    <View
                                        key={index}
                                        style={[
                                            styles.podiumStep,
                                            {
                                                backgroundColor: index === 0?"#40C9FF":index===1?"#FF4D4F":"#58CC02",
                                                height: index === 0 ? hp(23) : index === 1 ? hp(17) : hp(11),
                                            },
                                        ]}
                                    >
                                        <Image source={{uri:p.profiles.avatar_url}} style={styles.avatar} />
                                        <Text className='text-3xl text-white font-lalezar ' >{index+1}</Text>
                                        
                                    </View>
                                ))}
                            </ImageBackground>
                        </View>
                        </LinearGradient>
                        <View style={styles.tableView}>
                            <Table className='w-full'
                            // style={styles.table}
                            >

                                <TableBody className=' w-full '>
                                    {topUsers.map((row:any, i:number) => (
                                        <TableRow key={i} className={cn('max-h-[15%] rounded-xl mb-3 ', i === 0 ? 'bg-[#40C9FF]' : i === 1 ? 'bg-[#FF4D4F]' : i === 2 ? 'bg-[#58CC02]' : 'bg-white border-black border-2')}
                                        // style={[{ height: hp(7), borderRadius: 10, marginBottom: 4, // This is key!
                                        // }, i == 0 ? { backgroundColor: "#40C9FF" } : i == 1 ? { backgroundColor: "#FF4D4F" } : i == 2 ? { backgroundColor: "#FFD318" } : { borderColor: "black", borderWidth: 2, backgroundColor: "white" }]}
                                        >
                                            <TableData className={cn(' max-w-[18%] text-center font-lalezar text-2xl ', i > 2 ? 'text-black' : 'text-white')}
                                            >{tableData[i].medal}</TableData>
                                            <TableData className={cn(' max-w-[56%] text-center font-lalezar overflow-hidden text-2xl', i > 2 ? 'text-black' : 'text-white')}
                                            >{row.profiles.username?row.profiles.username:row.user_name}</TableData>
                                            <TableData className={cn(' max-w-[26%] text-center font-lalezar text-2xl')}
                                            >{row.points}</TableData>
                                        </TableRow>
                                    ))}
                                </TableBody>


                                <TableCaption style={{backgroundColor:"transparent", }} >
                                    <Text style={styles.footerText}>This is a sample leaderboard</Text>
                                </TableCaption>

                            </Table>
                        </View>
                </View>
            </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({

    container: {
    },
    tableView: {
        alignItems: 'center',
        paddingHorizontal: wp(3),
    },

    table: {
        borderRadius: 12,
        overflow: 'hidden',
    },
    podiumBackgroundImage: {

        borderRadius: 20,
        resizeMode: 'center',
        width: '100%',
        height: '70%',
    },


    podiumContainer: {
        height: hp(28),
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        marginBottom: hp(0.5),
        borderRadius: 20,

    },
    podiumStep: {
        width: wp(25),
        borderWidth: 1,
        borderRadius: 8,
        borderTopColor: '#FFE792',
        borderLeftColor: '#FFE792',
        borderRightColor: '#FFE792',
        marginHorizontal: 4,
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingBottom: hp(1),
        borderBottomColor: 'black',
        borderBottomWidth: 6,
    },
    avatar: {
        width: wp(12),
        height: wp(12),
        borderRadius: 24,
        position: 'absolute',
        resizeMode: 'center',
        top: -hp(2),
        backgroundColor: 'white',

    },

    footerText: {
        textAlign: 'center',
        fontStyle: 'italic',
        fontWeight: 'bold',

    },


});
