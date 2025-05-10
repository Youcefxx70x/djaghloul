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
  import React from "react"
import { View ,Image} from "react-native"
import { useCourseModal } from "~/store/useStore"
import { Heading } from "../ui/heading"
import { Play } from 'lucide-react-native';

  const CourseModal=()=> {
    const router=useRouter()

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
          <AlertDialogContent className="bg-green-500 border-green-300 opacity-95 border-2 rounded-xl items-center animate-pulse">
            <AlertDialogHeader>
                <Text className="text-white font-lalezar text-3xl">{title}</Text>
            </AlertDialogHeader>
            <AlertDialogBody >
                 <Button onPress={handlePress} variant={"super"} size="lg"><Play size={20} fill={'white'}/></Button>
            </AlertDialogBody>
            <AlertDialogFooter className="w-full">
               
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </>
    )
  }

  export default CourseModal