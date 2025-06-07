import React, { useContext, useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, Modal, StyleSheet, ActivityIndicator } from 'react-native';
import { AntDesign } from "@expo/vector-icons";
import { router } from 'expo-router';
import MainContainer from '~/components/main/MainContainer';
import { hp, wp } from '~/helpers/common';
import { Button } from '~/components/ui/button';
import HeaderBar from '~/components/HeaderBar';
import { supabase } from '~/lib/supabase'; // Update this path if needed
import { AuthContext } from '~/components/guard/SessionProvider';
import { MainContext } from '~/components/context/Context';
import Loading from '~/components/anim/Loading';

export default function EditProfileScreen() {
  //
  
  //const [userId, setUserId] = useState<string | null>(null);
  

  const {  loading:contextLoading,profile,refetch:refetchProfile } = useContext(AuthContext)
  const {refetch}=useContext(MainContext)
  const [selectedAvatar, setSelectedAvatar] = useState(profile.avatar_url || '');
  const [username, setUsername] = useState(profile.username)
  const userId=profile.id
  const [isAvatarModalVisible, setIsAvatarModalVisible] = useState(false);
  const [avatarUrls, setAvatarUrls] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [pending,setPending]=useState(false)


  useEffect(() => {
    
    fetchAvatars();
  }, []);

  const fetchAvatars = async () => {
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

    setAvatarUrls(urls);
    setLoading(false);
  };

  const openAvatarModal = () => setIsAvatarModalVisible(true);
  const closeAvatarModal = () => setIsAvatarModalVisible(false);

  const handleSelectAvatar = (url: string) => {
    setSelectedAvatar(url);
    closeAvatarModal();
  };

  const handleSave = async () => {
    setPending(true)
    if (!userId || !selectedAvatar) return;

    const { error } = await supabase
      .from('profiles')
      .update({ username, avatar_url: selectedAvatar })
      .eq('id', userId);

    if (error) {
      console.error('Error saving profile:', error.message);
    } else {
      console.log('Profile updated!');
      await refetchProfile()
      await refetch()
      setPending(false)
      router.back(); // Go back after save
    }

  };

  return (
    <MainContainer>
      <View>
        {/* Header */}
        <HeaderBar 
          first={
            <TouchableOpacity onPress={() => router.back()} disabled={pending}>
              <AntDesign name="arrowleft" size={24} color="black" />
            </TouchableOpacity>
          }
          middle={<Text className='font-lalezar text-3xl text-[#333]'>تعديل الحساب</Text>}
          last={undefined}
        />

        {/* Avatar Section */}
        <TouchableOpacity onPress={openAvatarModal} style={styles.avatarContainer} disabled={pending}>
          {selectedAvatar ? (
            <Image source={{ uri: selectedAvatar }} style={styles.avatarImage} />
          ) : (
            <View style={[styles.avatarImage, { backgroundColor: "#ccc" }]} />
          )}
          <Text style={styles.changeAvatarText}>تبديل الشخصية</Text>
        </TouchableOpacity>

        {/* Name Input */}
        <View style={styles.nameContainer}>
          <Text style={styles.nameLabel}>تغيير الاسم</Text>
          <TextInput
            value={username}
            onChangeText={setUsername}
            placeholder="Name by default"
            style={styles.nameInput}
          />
        </View>

        {/* Save Button */}
        <View style={{ alignItems: 'center', marginTop: hp(2) }}>
          <Button className='w-[30%] pt-2' variant={"primary"} size={"lg"} onPress={handleSave} disabled={pending}>
           <Text className='text-2xl text-white'> حفظ </Text>
          </Button>
        </View>

        {/* Avatar Modal */}
        <Modal visible={isAvatarModalVisible} transparent animationType="slide">
          <View style={styles.modalBackground}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>اختر شخصيتك</Text>
              <ScrollView contentContainerStyle={styles.modalScroll}>
                {loading ? (
                  <ActivityIndicator size="large" color="#0EA5E9" />
                ) : (
                  <View style={styles.avatarOptionsContainer}>
                    {avatarUrls.map((url, index) => (
                      <TouchableOpacity key={index} onPress={() => handleSelectAvatar(url)}>
                        <Image source={{ uri: url }} style={styles.avatarOption} />
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </ScrollView>
              <TouchableOpacity onPress={closeAvatarModal} style={styles.cancelButton}>
                <Text style={styles.cancelButtonText}>رفض</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
      {pending&&<Loading/>}
    </MainContainer>
  );
}

const styles = StyleSheet.create({
  avatarContainer: {
    alignItems: "center",
    marginBottom: 8,
    marginTop: hp(4),
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "#00BFFF",
  },
  changeAvatarText: {
    marginTop: 10,
    color: "#0EA5E9",
    fontFamily: "nunito_b",
    fontSize: 16,
  },
  nameContainer: {
    alignSelf: "center",
    width: "90%",
    paddingHorizontal: 16,
  },
  nameLabel: {
    color: "#374151",
    fontFamily: "Lalezar_400Regular",
    marginBottom: 2,
    marginTop: 19,
    fontSize: 21,
    textAlign: "right",
  },
  nameInput: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingHorizontal: wp(4),
    paddingVertical: 12,
    fontSize: 14,
    marginBottom: 16,
    fontFamily: "nunito_s",
    textAlign: "right",
    width: "100%",
  },
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 24,
    width: "91%",
  },
  modalTitle: {
    textAlign: "center",
    fontSize: 18,
    fontFamily: "lalezar",
    marginBottom: 16,
  },
  modalScroll: {
    alignItems: "center",
  },
  avatarOptionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 16,
  },
  avatarOption: {
    width: 80,
    height: 80,
    borderRadius: 40,
    margin: 8,
  },
  cancelButton: {
    marginTop: 24,
  },
  cancelButtonText: {
    textAlign: "center",
    color: "#0EA5E9",
    fontFamily: "lalezar",
    fontSize: 16,
  },
});

/*const fetchUserData = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error || !data?.user) {
        console.error("Error fetching user:", error?.message);
        return;
      }

      const id = data.user.id;
      setUserId(id);

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("username, avatar_url")
        .eq("id", id)
        .single();

      if (profileError) {
        console.error("Error fetching profile:", profileError.message);
      } else {
        setUsername(profile.username || '');
        setSelectedAvatar(profile.avatar_url || '');
      }
    };

    fetchUserData();*/