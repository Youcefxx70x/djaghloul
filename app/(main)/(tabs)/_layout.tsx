import Tabs from "@/components/common/NavigationTabs"
import React from "react"
import { StatusBar } from "expo-status-bar";
import CourseModal from '@/features/learn/dialogs/CourseModal';

const TabsNavigation = () => {
   


  
  return (<>
      <StatusBar style="auto" translucent backgroundColor="transparent" />
      <CourseModal/>
      <Tabs/>
      </>

  )

}
export default TabsNavigation;