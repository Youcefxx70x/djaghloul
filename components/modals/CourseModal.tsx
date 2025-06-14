import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogFooter,
    AlertDialogBody,
    AlertDialogBackdrop,
  } from "@/components/ui/alert-dialog"
  import { Button} from "@/components/ui/button"

  import { Text } from "@/components/ui/text"
    import { useRouter } from "expo-router"
  import React, { useEffect, useState } from "react"

import { useCourseModal } from "~/store/store"

import { Play } from 'lucide-react-native';
import { cn } from "~/lib/utils"
import LottieView from "lottie-react-native"
import { hp, wp } from "~/helpers/common"
import { TouchableOpacity, View } from "react-native"
import { LinearGradient } from 'expo-linear-gradient';


 

  const CourseModal=()=> {
    const router=useRouter()
    const {isOpen,close,title,locked,href,setVis}=useCourseModal()
    const handlePress = () => {
    console.log("CourseModal: Button pressed for title:", title);

   
    try {
        console.log(locked)
        if(!locked){
            console.log(locked)
            router.push(href as any)
        }
       // Call the stored onPress function
      console.log("CourseModal: onPress executed successfully");
    } catch (error) {
      console.error("CourseModal: Error executing onPress:", error);
    }finally{
        close()
    }
  };

  
    return (
      <>
        <AlertDialog isOpen={isOpen} onClose={()=>{setVis();close()}} size="lg" >
          <AlertDialogBackdrop />
          <View
          >
            <AlertDialogContent style={{ backgroundColor: '#fff', borderRadius: 18, borderWidth: 2, borderColor: 'orange', alignItems: 'center' }}>
            <AlertDialogHeader>
                <Text className="text-orange-600 font-lalezar text-3xl">{title}</Text>
            </AlertDialogHeader>
            <AlertDialogBody >
            <TouchableOpacity onPress={handlePress}>
            <LottieView
                            source={require('@/assets/lotties/play.json')}
                            autoPlay
                            loop
                            style={{ width: wp(30), height: hp(15),  }}
                            />
              </TouchableOpacity>
                 
            </AlertDialogBody>
            </AlertDialogContent>
          </View>
        </AlertDialog>
      </>
    )
  }

  export default CourseModal