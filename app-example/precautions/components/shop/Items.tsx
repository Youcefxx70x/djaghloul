import React, { useEffect, useState } from 'react';
import { Image, ScrollView, Text, TouchableHighlight, TouchableOpacity, View } from 'react-native';
import { Button } from '~/components/ui/button';
import { supabase } from '~/lib/supabase';
import { cn } from '~/lib/utils';

type Props = {
  hearts: number;
  points: number;
};

const POINT_TO_REFILL = 50;

const Items = ({ hearts, points }: Props) => {
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [pending, setPending] = useState(false);
  const [selectedAvatar,setSelectedAvatar]=useState<{key?:number,url?:string}>({})
  console.log(imageUrls)

  useEffect(() => {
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
        console.log('Fetched URLs:', urls);
        setImageUrls(urls);
      } catch (err) {
        console.error('Unexpected error:', err);
      }
    }
    fetchBitmojis();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      {/* Refill Hearts Section */}
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16, gap: 16, marginTop: 10, backgroundColor: 'white', opacity: 0.85, borderRadius: 8 }}>
        <Image source={require('@/assets/icons/heart.png')} style={{ width: 80, height: 80 }} />
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: 'Lalezar', fontSize: 24, color: '#4b5563' }}>Refill Hearts:</Text>
          <Button
            variant="secondary"
            disabled={pending || hearts === 5 || points < POINT_TO_REFILL}
            onPress={() => {}}
          >
            {hearts === 5 ? (
              <Text style={{ fontSize: 24 }}>full</Text>
            ) : (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image source={require('@/assets/icons/flash.png')} style={{ width: 20, height: 20 }} />
                <Text style={{ fontSize: 24 }}>{POINT_TO_REFILL}</Text>
              </View>
            )}
          </Button>
        </View>
      </View>

      {/* Unlimited Hearts Section */}
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16, gap: 16, marginTop: 10, backgroundColor: 'white', opacity: 0.85, borderRadius: 8 }}>
        <Image source={require('@/assets/icons/unlimited.png')} style={{ width: 80, height: 80 }} />
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: 'Lalezar', fontSize: 24, color: '#4b5563' }}>Unlimited Hearts:</Text>
          <Button variant="primary" disabled onPress={() => {}}>
            <Text style={{ fontSize: 24 }}>upgrade</Text>
          </Button>
        </View>
      </View>

      {/* ScrollView for Bitmoji Images */}
      <ScrollView style={{ flex: 1, marginTop: 16}}>
        {imageUrls.length > 0 ? (
          imageUrls.map((url, index) => (
            <TouchableOpacity className={cn("w-[90px] h-[80px]",selectedAvatar.key===index?"border-2":"")} onPress={()=>{setSelectedAvatar({key:index,url})}}>
            <View key={index} style={{ marginBottom: 8, alignItems: 'center' }}>
              <Image
                source={{ uri: url }}
                accessibilityLabel={`bitmoji-${index}`}
                style={{ width: 80, height: 80, borderRadius: 8, backgroundColor: '#e0e0e0' }}
                resizeMode="cover"
                onError={(e) => console.log(`Image ${index} load error:`, e.nativeEvent.error)}
              />
            </View>
            </TouchableOpacity>
          ))
        ) : (
          <Text style={{ textAlign: 'center', color: '#4b5563', fontSize: 16, marginVertical: 20 }}>No Bitmojis found</Text>
        )}
      </ScrollView>
    </View>
  );
};

export default Items;