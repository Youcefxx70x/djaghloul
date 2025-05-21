import Tabs from "@/components/navigation/Tabs"
import React from "react"
import { StatusBar } from "expo-status-bar";
import  CourseModal  from '~/components/modals/CourseModal';

const TabsNavigation = () => {
   


  
  return (<>
      <StatusBar style="auto" translucent backgroundColor="transparent" />
      <CourseModal/>
      <Tabs/>
      </>

  )

}
export default TabsNavigation;