import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogBody,
  AlertDialogBackdrop,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useMemo } from "react";
import { useCourseModal } from "~/store/store";
import { Book, FileQuestion, GlassesIcon, Play } from "lucide-react-native";

import { hp, wp } from "~/helpers/common";

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolateColor,
} from "react-native-reanimated";

const AnimatedAlertDialogContent = Animated.createAnimatedComponent(AlertDialogContent);

const CourseModal = () => {
  const router = useRouter();
  const { isOpen, close, title, locked, href, setVis } = useCourseModal();
  /*let lesHref= href?.replace("lesson", "lesson_res");
  const href_split = href.split("/");
 
  if(!!parseInt(href_split[href_split.length - 1])){
    lesHref=lesHref+"/"+href_split[href_split.length - 1]
  }
*/


  const lesHref = useMemo(() => {
  if (!href) return "";
        let res = href.replace("lesson", "lesson_res");
         const parts = href.split("/");
        const last = parts[parts.length - 1];
        if (!!parseInt(last)) {
             res += "/" + last;
        }
       return res;
    }, [href]);

 

  
  
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, { duration: 1000 }),
      -1, // infinite
      true // reverse
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      progress.value,
      [0, 1],
      ["#22c55e", "#eab308"] // green-500 to yellow-500
    );
    return {
      backgroundColor,
    };
  });

  const handlePress = useCallback(() => {
    try {
      if (!locked) {
        router.push(href as any);
      }
    } catch (error) {
      console.error("CourseModal: Error executing onPress:", error);
    } finally {
      close();
    }
  }, [href, locked]);


    const handlePressLesson = useCallback(() => {
        try {
          if (!locked) {
            router.push(lesHref as any);
          }
        } catch (error) {
          console.error("CourseModal: Error executing onPress:", error);
        } finally {
          close();
        }
  },[locked, lesHref]);

  return (
    <AlertDialog isOpen={isOpen} onClose={() => { setVis(); close(); }} size="md">
      <AlertDialogBackdrop />
      <AnimatedAlertDialogContent
        style={animatedStyle}
        className="border-green-300 border-2 rounded-xl items-center"
      >
        <AlertDialogHeader>
          <Text className="text-white font-lalezar text-3xl">{title}</Text>
        </AlertDialogHeader>
        <AlertDialogBody>
     
        </AlertDialogBody>
        <AlertDialogFooter className="w-full justify-center flex-row-reverse">
          <Button onPress={handlePress} variant={"super"} size="lg">
            <Play size={30} fill={"white"} />
          </Button>

          <Button onPress={handlePressLesson} variant={"super"} size="lg">
            <FileQuestion size={30} fill={"white"} />
          </Button>
        </AlertDialogFooter>
      </AnimatedAlertDialogContent>
    </AlertDialog>
  );
};

export default CourseModal;
