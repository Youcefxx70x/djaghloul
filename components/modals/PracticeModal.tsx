import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogFooter,
    AlertDialogBody,
    AlertDialogBackdrop,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

import { Text } from "@/components/ui/text"
import { useRouter } from "expo-router"
import React from "react"
import { View, Image } from "react-native"
import { usePractiseModal } from "~/store/store"

const PractiseModal = () => {

    const { isOpen, close } = usePractiseModal()
    const router = useRouter()

    return (
        <>
            <AlertDialog isOpen={isOpen} onClose={close} size="lg">
                <AlertDialogBackdrop />
                <AlertDialogContent className="bg-slate-100">
                    <AlertDialogHeader>
                        <View className="w-full items-center gap-2">
                            <View className="flex-row items-center justify-center bg-slate-200 rounded-full px-5">
                                <Text className="text-[120px] tracking-wider text-red-600 font-lalezar -mr-2 ">+</Text>

                                <Image source={require('~/assets/icons/heart.png')} className=" h-[180px] w-[180px]" />
                            </View>

                            <Text className="text-3xl font-lalezar tracking-wider text-yellow-800 mt-1 line-clamp-4 capitalize py-2 ">تدرب أكثر</Text>
                        </View>
                    </AlertDialogHeader>
                    <AlertDialogBody className="mt-2 mb-4 border-2 border-slate-400 rounded-xl px-4 py-4">
                        <Text className="font-outfit_sb text-center text-xl  text-slate-600 capitalize ">تدرب أكثر و وأحصل على المزيد من القلوب</Text>
                    </AlertDialogBody>
                    <AlertDialogFooter className="w-full">
                        <View className=" items-center w-full gap-3">
                            <Button
                                variant="primary"
                                onPress={close}
                                size="lg"
                                className="h-[50px] w-[90px] "
                            >
                                <Text className="text-white"> حسنا </Text>
                            </Button>

                        </View>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    )
}

export default PractiseModal