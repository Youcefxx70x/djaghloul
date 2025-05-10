import { NavigationContainer } from "@react-navigation/native"
import Tabs from "@/components/navigation/Tabs"
import React, { useContext, useEffect } from "react"
import { supabase } from "~/lib/supabase";
import { AuthContext } from "~/components/guard/SessionProvider";
import  CourseModal  from '~/components/modals/CourseModal';
const TabsNavigation = () => {
 const {setSession}=useContext(AuthContext)
     useEffect(() => {
      const logoutIfBroken = async () => {
        const { data, error } = await supabase.auth.getUser();
        if (error || !data?.user) {
          await supabase.auth.signOut(); // clear token from storage
          setSession(null); // this will also reset your context
        }
      };
      logoutIfBroken();
    }, []);
  return (<>
      <CourseModal/>
      <Tabs/>
      </>
  )

}
export default TabsNavigation;