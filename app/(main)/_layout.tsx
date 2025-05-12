import Tabs from "@/components/navigation/Tabs"
import React, { useContext, useEffect } from "react"
import { supabase } from "~/lib/supabase";
import { AuthContext } from "~/components/guard/SessionProvider";
import  CourseModal  from '~/components/modals/CourseModal';
import { useSoundStore } from "~/store/useSound";
import LoadingLottie from "~/components/anim/LoadingLottie";
const TabsNavigation = () => {
    const { initializeSound, isLoaded } = useSoundStore();

      useEffect(() => {
          initializeSound();
     }, [initializeSound]);

     if (!isLoaded) {
    return (
      <LoadingLottie />
    );
  }
  return (<>
      <CourseModal/>
      <Tabs/>
      </>
  )

}
export default TabsNavigation;