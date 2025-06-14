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
import React, { useRef, useEffect } from "react"
import { View } from "react-native"
import { useChallengeModal } from "~/store/store"
import { VideoView, useVideoPlayer } from 'expo-video'
import { hp } from "~/helpers/common"



const getVideoSource = (type: string) => {
    switch (type) {
      case 'SELECT':
        return require('@/assets/videos/Select.mp4');
      case 'MATCH':
        return require('@/assets/videos/Match.mp4');
      case 'DRAG_DROP_MULTIPLE':
        return require('@/assets/videos/Fill.mp4');
      case 'DRAG_GAME':
        return require('@/assets/videos/Drag.mp4');
      default:
        return null;
    }
  };


const ChallengeModal = ({ challengeType }: { challengeType: string }) => {
    const { isOpen, close } = useChallengeModal()
    const router = useRouter()
    const videoSource = getVideoSource(challengeType);
    const player = useVideoPlayer(videoSource);
    useEffect(() => {
        if (player) {
            player.loop = true;
            if (isOpen) {
                player.volume = 0;
                player.currentTime = 0;
                player.play();
            } else {
                player.pause();
            }
        }
    }, [isOpen, player]);
   

    return (
        <AlertDialog isOpen={isOpen} onClose={close}>
            <AlertDialogBackdrop />
            <AlertDialogContent>
                <View className="bg-white my-auto overflow-hidden w-full p-4 rounded-lg">


                    <AlertDialogBody className="mt-2 mb-4 border-2 border-slate-400 rounded-xl px-4 py-4">
                        {isOpen && (
                            <VideoView
                                player={player}
                                style={{ width: '100%', height: hp(50), borderRadius: 12, backgroundColor: '#000' }}
                                contentFit="cover"
                                
                                nativeControls={false}
                            />
                        )}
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