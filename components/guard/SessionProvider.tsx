import { createContext,useContext, useEffect, useState } from "react";


import { supabase } from "~/lib/supabase";

export const AuthContext = createContext<any>(null);

const SessionProvider = ({children}:{children:React.ReactNode}) => {
    const [session,setSession]=useState<any>(null)
    const [profile,setProfile] = useState<any>(null)
    const [userPfp,setUserPfp]=useState<any>(null)
    const [conf,setConf] = useState<boolean>(false)
    const [finalizedOnboarding,setFinalizedOnboarding]=useState(false)
    const [loading,setLoading]=useState (true)

      const profile_getter=async()=>{
      setLoading(true)
      if(session && session.user){
      
        const {data, error, status} = await supabase.from('profiles').select(`id, username, avatar_url,onboarding_status,selected_year`).eq('id', session.user.id).single()
        if (error && status !== 406) {
          throw error
        }
        if (data) {
          setProfile(data)
          setFinalizedOnboarding(data.onboarding_status && data.selected_year)
          if(data.avatar_url){
            getUserPfp(data.avatar_url)
          }
        }
  
  
      }
      else{setProfile(null)}

      setLoading(false)
    }

    
    const logoutIfBroken = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error || !data?.user) {
        await supabase.auth.signOut(); // clear token from storage
        setSession(null); // this will also reset your context
      }
    };

 

    const getUserPfp=async (url:string)=>{
      const { data, error } = await supabase.storage.from('avatars').download(url)
      if (error) {
        throw error
      }
      const fr = new FileReader()
      fr.readAsDataURL(data)
      fr.onload = () => {
        setUserPfp(fr.result as string)
      }
    
    }

    useEffect(() => {
      setLoading(true)
      console.log("running0...")
      supabase.auth.getSession().then(({ data: { session } }) => {setSession(session)
       
      })
               // Subscribe to auth state changes
            const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session || null);
            setLoading(false)
            });

          
            logoutIfBroken();
    // Cleanup subscription on unmount
    return () => {
      subscription.unsubscribe();
  
    };
  }, []);

  useEffect(() => {

  
    profile_getter()
    
    
  },[session,conf])

  const refetch=async ()=>{
    await profile_getter()
  }
            
        
              

    
    return (
         <AuthContext.Provider value={{ session, setSession,profile,userPfp,conf,setConf,finalizedOnboarding,loading,refetch }}>
            {children}
        </AuthContext.Provider>
    );
}



export default SessionProvider;


