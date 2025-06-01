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
import { View } from "react-native"
import { useChallengeModal } from "~/store/store"

const ChallengeModal = () => {
    const { isOpen, close } = useChallengeModal()
    const router = useRouter()

    return (
        <AlertDialog isOpen={isOpen} onClose={close}>
            <AlertDialogBackdrop />
            <AlertDialogContent>
                <View className="bg-slate-100 my-auto overflow-hidden w-full p-4 rounded-lg">
                    <AlertDialogHeader>
                        <View className="w-full items-center gap-2">
                            <View className="flex-row-reverse items-center justify-center bg-slate-200 rounded-full px-5">
                                <Text className="text-[120px] tracking-wider text-red-600 font-lalezar">شرح</Text>
                            </View>
                            <Text className="text-3xl font-lalezar tracking-wider text-yellow-800 mt-1 line-clamp-4 capitalize py-2">التمرين</Text>
                        </View>
                    </AlertDialogHeader>

                    <AlertDialogBody className="mt-2 mb-4 border-2 border-slate-400 rounded-xl px-4 py-4">
                        <Text className="font-outfit_sb text-center text-xl text-slate-600 capitalize" style={{ writingDirection: 'rtl' }}>فيديو</Text>
                    </AlertDialogBody>

                    <AlertDialogFooter className="w-full mt-auto">
                        <View className="items-center w-full gap-3">
                            <Button
                                variant="primary"
                                onPress={close}
                                size="lg"
                                className="h-[50px] w-[90px]"
                            >
                                <Text className="text-white">حسنا</Text>
                            </Button>
                        </View>
                    </AlertDialogFooter>
                </View>
            </AlertDialogContent>
        </AlertDialog>
    )
}

export default ChallengeModal