import React, { useCallback, useContext, useEffect, useState } from 'react';
import { Pressable, StyleSheet, View,Text,Image, FlatList, ImageSourcePropType,  } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming,Easing } from 'react-native-reanimated';
import Book from './year_svg_png/book.png'
import Girl from './year_svg_png/girl.png'
import Teacher from './year_svg_png/teacher.png'
import Female from './year_svg_png/female.png'
import Rocket from './year_svg_png/rocket.png'
import { Button } from '~/components/ui/button';
import { ScrollView } from 'react-native-gesture-handler';
import { supabase } from '~/lib/supabase';
import  { AuthContext } from '~/components/guard/SessionProvider';
import { useRouter } from 'expo-router';


const Step3 = ({years}:any) => {
  const router=useRouter()
    const [selectedYear, setSelectedYear] = useState<number>(1);
    const [loading ,setLoading]=useState(false)
    const {session,profile,setConf}=useContext(AuthContext)
    console.log(session)
    console.log(profile)
    console.log("year",years)
  
      const finalizeProfileSetup= useCallback(async()=>{
        setLoading(true)
        if(!session?.user) throw new Error("something went wrong")
       
        try{
          const updates={id:profile.id ,selected_year:selectedYear,onboarding_status:true, updated_at: new Date()}
          const {error} = await supabase.from('profiles').upsert(updates)
          console.log(data)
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


      },[session])  
       
       
 

      
 

   function viewableChange({viewableItems}:any){
    console.log("viewableItems",viewableItems.length)
    if (viewableItems.length > 0) {
      setActiveItem(viewableItems[0].key);
    }
   
  };
    console.log(Book)
    const data=[{id:1,year:1,text:'year1',available:true,icon:Book},{id:2,year:2,text:'year2',available:false,icon:Girl},{id:3,year:3,text:'year3',available:false,icon:Teacher},{id:4,year:4,text:'year4',available:false,icon:Rocket},{id:5,year:5,text:'year5',available:false,icon:Female}]
    console.log(data[0].icon)
    const [activeItem,setActiveItem]=useState(data[0])
    


  

    

  
    return (
        
        <View className="flex-col-reverse  justify-start h-full items-start overflow-hidden flex-1">
        <View className="items-center justify-center w-full h-[20%] ">
              {selectedYear.name&&<Text className="text-2xl font-nunito_xb bg-lime-400 border-y-2 border-white w-full text-slate-700 text-center opacity-60">{selectedYear?.name}</Text>}
              <Button onPress={finalizeProfileSetup} variant="primary" className="w-80 mx-auto" disabled={loading||!selectedYear ||!selectedYear.available }>Finish</Button>
        </View>
        <FlatList
        contentContainerClassName='h-full justify-end '
        contentContainerStyle={{height:700,justifyContent: 'center',alignItems: 'center',alignSelf: 'center'}}
        className=""
        
        showsHorizontalScrollIndicator={false}
        horizontal
        data={years}
        keyExtractor={(item:any)=>item.id}
        renderItem={({item}) => ( <Component  item={item} activeItem={activeItem} setSelectedYear={setSelectedYear} selectedYear={selectedYear}/>) }
        
        

        onViewableItemsChanged={viewableChange}
        viewabilityConfig={{
          itemVisiblePercentThreshold: 70,
        }}
        />

        

        
       
        </View>
    );
}

const styles = StyleSheet.create({})

export default Step3;


const Component=({item,activeItem,setSelectedYear,selectedYear}:any)=>
    {   
        const scale = useSharedValue( activeItem=== item.id ? 1.1 : 0.9);
        const opacity = useSharedValue( activeItem=== item.id ? 1 : 0);

       

        useEffect(() => {
            if (activeItem === item.id) {
            // Zoom in: animate scale from 0.9 to 1.1
            scale.value = withTiming(1.26, { duration: 500,easing: Easing.inOut(Easing.linear)});
            opacity.value = withTiming(1, { duration: 500 })
            } else {
            // Zoom out: animate scale from 1.1 to 0.9
            scale.value = withTiming(0.9, { duration: 500 });
            opacity.value = withTiming(0, { duration: 500 })
            }
        }, [activeItem]);

        
          const animatedStyle = useAnimatedStyle(() => {
            return {
              transform: [{ scale: scale.value }],
            };
          });
          const textStyle=useAnimatedStyle(() =>{
            return{
                opacity: opacity.value }
          })
        
        return(
        <Animated.View style={animatedStyle} className="mx-10 w-52 h-[50%]" >
        <Pressable
            className="w-full h-full rounded-2xl border-2 items-center justify-center android:shadow-lg ios:shadow-xl shadow-black/20 active:opacity-90 mx-2"
            style={{
            backgroundColor: selectedYear.id=== item.id ?'#58CC02':"#FFF",
            borderColor:  selectedYear.id=== item.id ? '#FFF' : '#2F9E00',
            borderWidth: selectedYear.id=== item.id ? 3 : 2,
            }}
            onPress={() => {setSelectedYear(item)}}
            onMagicTap={() => {setSelectedYear(item)}}
            onHoverIn={() => {setSelectedYear(item)}}
            
        >
            <View className="mb-4  w-full h-full items-center justify-center relative ">
            <Image source={getIcon(item.icon)}  resizeMode='cover' className="w-full h-[95%]"  />
            <Animated.Text style={[textStyle,animatedStyle]} className="text-slate-700 text-2xl rounded-lg py-2 font-nunito_xb shadow-sm uppercase w-full text-center absolute top-[50%] bg-white z-1">
            {item.name}
            </Animated.Text>
            </View>
          
        </Pressable>
    </Animated.View>)}




const getIcon = (iconName:string) => {
  switch(iconName) {
    case 'book': return require('./year_svg_png/book.png');
    case 'teacher': return require('./year_svg_png/teacher.png');
    case 'female': return require('./year_svg_png/female.png');
    case 'rocket': return require('./year_svg_png/rocket.png');
    case 'girl': return require('./year_svg_png/girl.png');
   



    
   
  }
}