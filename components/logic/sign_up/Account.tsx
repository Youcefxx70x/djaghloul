import { useState, useEffect } from 'react'
import { supabase } from '../../../lib/supabase'
import { StyleSheet, View, Alert } from 'react-native'
import {  Input } from '@rneui/themed'
import { Session } from '@supabase/supabase-js'
import { Button } from '../../ui/button'
import { useRouter } from 'expo-router'
import Avatar from './Avatar'

export default function Account({ session ,setStep}: { session: Session,setStep:any }) {
  const [loading, setLoading] = useState(true)
  const [username, setUsername] = useState('')
  const [website, setWebsite] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const router=useRouter()

  useEffect(() => {
    if (session) getProfile()
  }, [session])

  async function getProfile() {
    try {
      setLoading(true)
      if (!session?.user) throw new Error('No user on the session!')

      const { data, error, status } = await supabase
        .from('profiles')
        .select(`username, website, avatar_url`)
        .eq('id', session?.user.id)
        .single()
      if (error && status !== 406) {
        throw error
      }

      if (data) {
        setUsername(data.username)
        setWebsite(data.website)
        setAvatarUrl(data.avatar_url)
      }
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert(error.message)
      }
    } finally {
      setLoading(false)
    }
  }

  async function updateProfile({
    username,
    website,
    avatar_url,
  }: {
    username: string
    website: string
    avatar_url: string
  }) {
    try {
      setLoading(true)
      if (!session?.user) throw new Error('No user on the session!')

      const updates = {
        id: session?.user.id,
        username,
        website,
        avatar_url,
        updated_at: new Date(),
      }

      const { error } = await supabase.from('profiles').upsert(updates)

      if (error) {
        throw error
      }
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert(error.message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    
    <View className="   flex-1  px-5" >
      <Avatar
        size={180}
        url={avatarUrl}
        onUpload={(url: string) => {
          setAvatarUrl(url)
          updateProfile({ username, website, avatar_url: url })
        }}
      />
      <View>
        <Input label="Email" value={session?.user?.email} disabled className="border rounded-xl border-slate-500 text-center  focus:border-green-400 focus:border-2 font-lalezar"/>
      </View>
      <View >
        <Input label="Username" value={username || ''} onChangeText={(text) => setUsername(text)} className="border rounded-xl border-slate-500 text-center  focus:border-green-400 focus:border-2 font-lalezar"/>
      </View>
      <View>
      
    </View>

      <View className="mt-8 mb-4" >
        <Button
          variant="primary"
          onPress={() => updateProfile({ username, website, avatar_url: avatarUrl })}
          disabled={loading}
        >
          {loading ? 'Loading ...' : 'Update'}

        </Button>
      </View>

      <View className="mb-4 flex-nowrap flex-row-reverse gap-4">
        <Button className="flex-1" variant="secondary" onPress={()=>{/*router.replace('../')*/ setStep(3)}} >Continue</Button>
        {/*<Button className="flex-1" variant="danger" onPress={() => {supabase.auth.signOut();router.replace('../') }} >Sign Out</Button>*/}
      </View>

      <View>
        
      </View>
    </View>
  )
}

