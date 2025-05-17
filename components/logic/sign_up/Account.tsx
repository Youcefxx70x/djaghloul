import { useState, useEffect } from 'react'
import { View, Alert, TouchableOpacity, Image, Text, StyleSheet } from 'react-native'
import { supabase } from '../../../lib/supabase'
import { Input } from '@rneui/themed'
import { Session } from '@supabase/supabase-js'
import { Button } from '../../ui/button'

export default function Account({ session, setStep }: { session: Session; setStep: any }) {
  const [loading, setLoading] = useState(true)
  const [username, setUsername] = useState('')
  const [website, setWebsite] = useState('')
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  const [avatarList, setAvatarList] = useState<string[]>([])
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null)

  useEffect(() => {
    if (session) {
      getProfile()
      fetchBitmojis()
    }
  }, [session])

  async function getProfile() {
    try {
      setLoading(true)
      if (!session.user) throw new Error('No user on the session!')

      const { data, error, status } = await supabase
        .from('profiles')
        .select(`username, website, avatar_url`)
        .eq('id', session.user.id)
        .single()

      if (error && status !== 406) throw error
      if (data) {
        setUsername(data.username)
        setWebsite(data.website)
        setAvatarUrl(data.avatar_url)
        setSelectedAvatar(data.avatar_url)
      }
    } catch (error) {
      Alert.alert((error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  async function fetchBitmojis() {
    try {
      const { data, error } = await supabase
        .storage
        .from('avatars')
        .list('bitmojis/', {
          limit: 100,
          offset: 0,
          sortBy: { column: 'name', order: 'asc' },
        })

      if (error) {
        console.error('Error fetching images:', error)
        return
      }

      const urls = data.map(file =>
        supabase.storage.from('avatars').getPublicUrl(`bitmojis/${file.name}`).data.publicUrl
      )

      setAvatarList(urls)
    } catch (err) {
      console.error('Unexpected error:', err)
    }
  }

  async function updateProfile(newAvatarUrl?: string) {
    try {
      setLoading(true)
      if (!session.user) throw new Error('No user on the session!')

      const updates = {
        id: session.user.id,
        username,
        website,
        avatar_url: newAvatarUrl ?? avatarUrl,
        updated_at: new Date(),
      }

      const { error } = await supabase.from('profiles').upsert(updates)
      if (error) throw error
      if (newAvatarUrl) {
        setAvatarUrl(newAvatarUrl)
        setSelectedAvatar(newAvatarUrl)
      }
    } catch (error) {
      Alert.alert((error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <View className="pt-20 flex-1 px-5">
      {avatarUrl && (
        <View style={{ alignItems: 'center', marginBottom: 20 }}>
          <Image source={{ uri: avatarUrl }} style={{ width: 100, height: 100, borderRadius: 50 }} />
        </View>
      )}

      <Text style={styles.title}>Select Your Avatar</Text>

      <View style={styles.grid}>
        {avatarList.length > 0 ? (
          avatarList.map((url, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.cell, selectedAvatar === url && styles.selectedCell]}
              onPress={() => setSelectedAvatar(url)}
            >
              <Image source={{ uri: url }} style={styles.image} />
            </TouchableOpacity>
          ))
        ) : (
          <Text style={{ textAlign: 'center', color: '#4b5563', fontSize: 16, marginVertical: 20 }}>
            No Bitmojis found
          </Text>
        )}
      </View>

      <View className="mb-4 mt-4">
        <Button
          variant="primary"
          onPress={() => updateProfile(selectedAvatar ?? avatarUrl ?? '')}
          disabled={loading}
        >
          {loading ? 'Saving…' : 'Save Avatar'}
        </Button>
      </View>

      <Input label="Email" value={session.user.email} disabled />
      <Input label="Username" value={username} onChangeText={setUsername} />

      <View className="mt-8 mb-4">
        <Button
          variant="primary"
          onPress={() => updateProfile()}
          disabled={loading}
        >
          {loading ? 'Saving…' : 'Update Profile'}
        </Button>
      </View>

      <View className="mb-4 flex-row-reverse gap-4">
        <Button className="flex-1" variant="secondary" onPress={() => setStep(3)}>
          Continue
        </Button>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  cell: {
    width: 80,
    height: 80,
    margin: 10,
    padding: 5,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedCell: {
    borderColor: '#00ACC1',
    backgroundColor: '#E0F7FA',
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
  },
})