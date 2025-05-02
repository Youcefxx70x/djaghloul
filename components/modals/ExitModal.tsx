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
import { useExitModal } from "~/store/useStore"

  const ExitModal=()=> {

    const{isOpen,close}=useExitModal()
    const router=useRouter()
  
    return (
      <>
        <AlertDialog isOpen={isOpen} onClose={close} size="lg">
          <AlertDialogBackdrop />
          <AlertDialogContent className="bg-slate-100">
            <AlertDialogHeader>
                <View className="w-full items-center gap-2">
                    <Image source={require('~/assets/imgs/sad_snail.png')} className=" h-[180px] w-[180px]"/>
                    <Text className="text-3xl font-lalezar tracking-wider text-yellow-800 mt-1 line-clamp-4 capitalize py-2 ">Wait Don&apos;t go 😭: </Text>
                </View>
            </AlertDialogHeader>
            <AlertDialogBody className="mt-2 mb-4 border-2 border-slate-400 rounded-xl px-4 py-4">
              <Text className="font-outfit_sb text-center text-xl capitalize text-slate-600 ">
              you&apos;re about to leave the lesson 
              are you sure?
              </Text>
            </AlertDialogBody>
            <AlertDialogFooter className="w-full">
                <View className="flex-row-reverse justify-between w-full gap-3">
              <Button
                variant="primary"
                onPress={close}
                size="lg"
              >
                <Text> Keep Learning</Text>
              </Button>
              <Button variant="dangerOutline" size="lg" onPress={()=>{router.replace('/learn');close()}}>
                <Text>    End Session</Text>
              </Button>
              </View>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </>
    )
  }

  export default ExitModal