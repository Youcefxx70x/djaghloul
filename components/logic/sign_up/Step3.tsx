import React, { useCallback, useContext, useEffect, useState } from 'react';
import { Pressable, StyleSheet, View,Text,Image, FlatList, ImageSourcePropType } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming,Easing } from 'react-native-reanimated';

import { Button } from '~/components/ui/button';
import { ScrollView } from 'react-native-gesture-handler';
import { supabase } from '~/lib/supabase';
import { AuthContext } from '~/components/guard/SessionProvider';
import { useRouter } from 'expo-router';
import { hp, wp } from '~/helpers/common';
import { Session } from '@supabase/supabase-js';

const Step3 = ({years}:any) => {
    const router=useRouter()
    const [selectedYear, setSelectedYear] = useState<any>(1);
    const [loading ,setLoading]=useState(false)
    const {session,profile,setConf}=useContext(AuthContext)
    //console.log(session)
    //console.log(profile)
    console.log("year",years)

    const finalizeProfileSetup= useCallback(async()=>{
        setLoading(true)
        if(!session?.user) throw new Error("something went wrong")
       
        try{
            const updates={id:profile.id ,selected_year:selectedYear,onboarding_status:true, updated_at: new Date()}
            const {error} = await supabase.from('profiles').upsert(updates)
            console.log(error)
            if (error) {
                throw error
            }
        }catch(er:any){
            throw new Error(er)
        }finally{
            setLoading(false)
            setConf(true)
            router.replace('../')
        }
    },[session as Session])  

    function viewableChange({viewableItems}:any){
        //console.log("viewableItems",viewableItems.length)
        if (viewableItems.length > 0) {
            setActiveItem(viewableItems[0].key);
        }
    }


    const [activeItem,setActiveItem]=useState(years[0].id);
    
    return (
        <View className="flex-col-reverse justify-start h-full items-start overflow-hidden flex-1">
            <View style={styles.bottomContainer}>
                
                <Button 
                    onPress={finalizeProfileSetup} 
                    variant="primary" 
                    style={styles.button}
                    disabled={loading||!selectedYear ||!selectedYear.available}
                >
                    <Text style={styles.buttonText}>Finish</Text>
                </Button>
            </View>

            <FlatList
                contentContainerStyle={styles.carouselContainer}
                showsHorizontalScrollIndicator={false}
                horizontal
                data={years}
                keyExtractor={(item:any)=>item.id}
                renderItem={({item}) => (
                    <Component 
                        item={item} 
                        activeItem={activeItem} 
                        setSelectedYear={setSelectedYear} 
                        selectedYear={selectedYear}
                    />
                )}
                onViewableItemsChanged={viewableChange}
                viewabilityConfig={{
                    itemVisiblePercentThreshold: 70,
                }}
            />

            <View style={styles.headerContainer}>
                <Text style={styles.headerText}>اختر السنة الدراسية</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    bottomContainer: {
        height: hp(15),
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: hp(2),
    },
   
    button: {
        width: wp(80),
        height: hp(8),
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: hp(2),
        
    },
    buttonText: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: hp(3),
        color: 'white',
        textAlign: 'center',
        includeFontPadding: false,
        textAlignVertical: 'center',
        lineHeight: hp(3.6),
    },
    carouselContainer: {
        height: hp(75),
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        paddingBottom: hp(5),
        paddingHorizontal: wp(10),
    },
    headerContainer: {
        width: '100%',
        paddingTop: hp(4),
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerText: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: hp(3.5),
        color: '#333',
        textAlign: 'center',
        includeFontPadding: false,
        textAlignVertical: 'center',
    },
});

const Component=({item,activeItem,setSelectedYear,selectedYear}:any)=> {   
    const scale = useSharedValue(activeItem=== item.id ? 1.1 : 0.9);
    const opacity = useSharedValue(activeItem=== item.id ? 1 : 0);

    useEffect(() => {
        if (activeItem === item.id) {
            scale.value = withTiming(1.26, { 
                duration: 500,
                easing: Easing.inOut(Easing.linear)
            });
            opacity.value = withTiming(1, { duration: 500 })
        } else {
            scale.value = withTiming(0.9, { duration: 500 });
            opacity.value = withTiming(0, { duration: 500 })
        }
    }, [activeItem]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const textStyle = useAnimatedStyle(() => ({
        opacity: opacity.value
    }));
        
    return (
        <Animated.View style={[animatedStyle, itemStyles.container]}>
            <Pressable
                style={[
                    itemStyles.pressable,
                    {
                        backgroundColor: selectedYear.id=== item.id ?'#58CC02':"#FFF",
                        borderColor: selectedYear.id=== item.id ? '#FFF' : '#2F9E00',
                        borderWidth: selectedYear.id=== item.id ? 3 : 2,
                    }
                ]}
                onPress={() => setSelectedYear(item)}
            >
                <View style={itemStyles.imageContainer}>
                    <Image 
                        source={typeof item.icon === 'string' ? { uri: item.icon } : item.icon}
                        className="rounded-lg"  
                        resizeMode='cover' 
                        style={itemStyles.image}  
                    />
                    <Animated.Text 
                        style={[
                            textStyle, 
                            animatedStyle, 
                            itemStyles.text,
                            {
                                backgroundColor: selectedYear.id === item.id ? 'gold' : '#E5E7EB',
                                color: selectedYear.id === item.id ? '#333' : '#4B5563'
                            }
                        ]}
                    >
                        {item.name}
                    </Animated.Text>
                </View>
            </Pressable>
        </Animated.View>
    );
}

const itemStyles = StyleSheet.create({
    container: {
        width: wp(52),
        height: hp(45),
        marginHorizontal: wp(10),
    },
    pressable: {
        width: '100%',
        height: '100%',
        borderRadius: wp(4),
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    imageContainer: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    image: {
        width: '95%',
        height: '95%',
    },
    text: {
        position: 'absolute',
        top: '95%',
        backgroundColor: 'gold',
        paddingVertical: hp(1),
        paddingHorizontal: wp(1),
        borderRadius: wp(2),
        fontSize: hp(2),
        fontFamily: 'Lalezar_400Regular',
        color: '#333',
        textAlign: 'center',
        textTransform: 'uppercase',
        width: '90%',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
        elevation: 2,
    },
});



export default Step3;