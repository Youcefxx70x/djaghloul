import { useState, useEffect } from 'react';
import { View, Alert, TouchableOpacity, Image, Text, StyleSheet, TextInput } from 'react-native';
import { supabase } from '~/lib/supabase';
import { Session } from '@supabase/supabase-js';
import { Button } from '~/components/ui/button';
import { hp, wp } from '~/lib/helpers/common';
import Fontisto from '@expo/vector-icons/Fontisto';

export default function AccountStep({ session, setStep }: { session: Session; setStep: (step: number) => void }) {
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState('');
  const [website, setWebsite] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [avatarList, setAvatarList] = useState<string[]>([]);
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);
  const [usernameFocused, setUserNameFocused] = useState(false);

  useEffect(() => {
    if (session) {
      getProfile();
      fetchBitmojis();
    }
  }, [session]);

  async function getProfile() {
    try {
      setLoading(true);
      if (!session.user) throw new Error('No user on the session!');

      const { data, error, status } = await supabase
        .from('profiles')
        .select(`username, website, avatar_url`)
        .eq('id', session.user.id)
        .single();

      if (error && status !== 406) throw error;
      if (data) {
        setUsername(data.username);
        setWebsite(data.website);
        setAvatarUrl(data.avatar_url);
        setSelectedAvatar(data.avatar_url);
      }
    } catch (error) {
      Alert.alert((error as Error).message);
    } finally {
      setLoading(false);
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
        });

      if (error) {
        console.error('Error fetching images:', error);
        return;
      }

      const urls = data.map(file =>
        supabase.storage.from('avatars').getPublicUrl(`bitmojis/${file.name}`).data.publicUrl
      );

      setAvatarList(urls);
    } catch (err) {
      console.error('Unexpected error:', err);
    }
  }

  async function updateProfile(newAvatarUrl?: string) {
    try {
      setLoading(true);
      if (!session.user) throw new Error('No user on the session!');

      const updates = {
        id: session.user.id,
        username,
        website,
        avatar_url: newAvatarUrl ?? avatarUrl,
        updated_at: new Date(),
      };

      const { error } = await supabase.from('profiles').upsert(updates);
      if (error) throw error;
      if (newAvatarUrl) {
        setAvatarUrl(newAvatarUrl);
        setSelectedAvatar(newAvatarUrl);
      }
    } catch (error) {
      Alert.alert((error as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View className="pt-10 flex-1 px-5 justify-around">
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

      <View>
        <Text style={styles.usernametitle}>Set your username</Text>

        <View
          style={[
            styles.inputContainer,
            {
              borderColor: usernameFocused ? 'green' : '#ccc',
              borderWidth: usernameFocused ? 3 : 1,
            },
          ]}
        >
          <Fontisto name="person" size={24} style={{ paddingRight: wp(2), color: usernameFocused ? 'green' : 'black' }} />
          <TextInput
            style={styles.input}
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
            onFocus={() => setUserNameFocused(true)}
            onBlur={() => setUserNameFocused(false)}
            keyboardType="email-address"
            textContentType="emailAddress"
            returnKeyType="next"
          />
        </View>
      </View>

      <View className="mb-4 flex-row-reverse gap-4 justify-center">
        <Button
          style={{ height: hp(6), width: wp(90) }}
          variant="secondary"
          disabled={loading}
          onPress={async () => {
            await updateProfile(selectedAvatar ?? avatarUrl ?? '');
            setStep(3);
          }}
        >
          Continue
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'Lalezar_400Regular',
  },
  usernametitle: {
    fontSize: 18,
    textAlign: 'left',
    marginTop: hp(3),
    fontFamily: 'Lalezar_400Regular',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  cell: {
    width: wp(30),
    height: hp(16),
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
    width: wp(24),
    height: hp(12),
    borderRadius: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    width: '100%',
    borderRadius: 8,
    paddingHorizontal: wp(3),
    paddingVertical: wp(2),
    alignItems: 'center',
    marginVertical: 10,
  },
  input: {
    flex: 1,
    height: hp(7),
    borderRadius: 8,
    paddingHorizontal: wp(3),
    backgroundColor: 'white',
    color: '#333',
  },
});
