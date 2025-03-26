import { useState, useEffect } from 'react'
import { supabase } from '~/lib/supabase'
import Auth from '~/components/Auth'
import Auth2 from '~/components/Auth2'
import Account from '~/components/Account'
import { View } from 'react-native'
import { Session } from '@supabase/supabase-js'

const Index = () => {
    const [session, setSession] = useState<Session | null>(null)

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
          setSession(session)
        })
        supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session)
          })
        }, [])
    
    return (
        <View>
            {session && session.user ? <Account key={session.user.id} session={session} /> : <Auth />}
        </View>
    );
}



export default Index;
