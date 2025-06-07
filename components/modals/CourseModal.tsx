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


 

  const CourseModal=()=> {
    const router=useRouter()
    const [bgColor,setColor]=useState("bg-green-500")
    useEffect(()=>{
      const intervalId = setInterval(() => {
          setColor((prev)=>prev==="bg-green-500"?"bg-yellow-500":"bg-green-500")
      }, 1000);

      return ()=>{
        clearInterval(intervalId)
      }
    
    },[])

    const{isOpen,close,title,locked,href,setVis}=useCourseModal()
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
        <AlertDialog isOpen={isOpen} onClose={()=>{setVis();close()}} size="lg">
          <AlertDialogBackdrop />
          <AlertDialogContent className={cn(" border-green-300 border-2 rounded-xl items-center ",bgColor)}>
            <AlertDialogHeader>
                <Text className="text-white font-lalezar text-3xl">{title}</Text>
            </AlertDialogHeader>
            <AlertDialogBody >
                 <LottieView
                            source={require('@/assets/lotties/dog.json')}
                            autoPlay
                            loop
                            style={{ width: wp(30), height: hp(15),  }}
                            
                          />
            </AlertDialogBody>
            <AlertDialogFooter className="w-full  justify-center">
              
                                <Button onPress={handlePress} variant={"super"} size="lg"><Play size={30} fill={'white'}/></Button>

            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </>
    )
  }

  export default CourseModal