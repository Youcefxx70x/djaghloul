import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, Modal, StyleSheet } from 'react-native';
import { AntDesign, Feather } from "@expo/vector-icons";
import { router } from 'expo-router';
import MainContainer from '~/components/main/MainContainer';
import { hp } from '~/helpers/common';
import { Button } from '~/components/ui/button';
import { Nunito_200ExtraLight } from '@expo-google-fonts/nunito';
import HeaderBar from '~/components/HeaderBar';

const avatarOptions = [
  require("@/assets/images/garcon.png"),
  require("@/assets/images/garcon 2.png"),
  require("@/assets/images/fille.png"),
  require("@/assets/images/fille 2.png"),
  require("@/assets/images/garcon.png"),
];

export default function EditProfileScreen() {
  
  const [name, setName] = useState('Name by default');
  const [selectedAvatar, setSelectedAvatar] = useState(avatarOptions[0]);
  const [isAvatarModalVisible, setIsAvatarModalVisible] = useState(false);

  const openAvatarModal = () => setIsAvatarModalVisible(true);
  const closeAvatarModal = () => setIsAvatarModalVisible(false);

  const handleSave = () => {
    console.log('Saved:', { name, selectedAvatar });
    // Here you can connect to Firebase or your API to actually save the profile
  };

  const handleSelectAvatar = (avatar: any) => {
    setSelectedAvatar(avatar);
    closeAvatarModal();
  };

  return (
    <MainContainer>
    <View >
      
      {/* Header */}
      <HeaderBar 
          first={<TouchableOpacity onPress={() => router.back()}>
            <AntDesign name="arrowleft" size={24} color="black" />
          </TouchableOpacity>}
          middle={<Text className='font-lalezar text-3xl text-[#333] '>EDIT PROFILE</Text>} 
          last={undefined}          
          
        />

      {/* Change Avatar */}
      <TouchableOpacity onPress={openAvatarModal} style={styles.avatarContainer}>
        <Image source={selectedAvatar} style={styles.avatarImage} />
        <Text style={styles.changeAvatarText}>CHANGE YOUR BITMOJI</Text>
      </TouchableOpacity>

      {/* Name Change */}
      <View style={styles.nameContainer}>
        <Text style={styles.nameLabel}>Name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Name by default"
          style={styles.nameInput}
        />
      </View>

      {/* Save Button */}
      <View style={{ alignItems: 'center' , marginTop: hp(2) }}>
        <Button className='w-36' variant={"primary"} size={"lg"}>Save</Button>
      </View>

      {/* Avatar Selection Modal */}
      <Modal visible={isAvatarModalVisible} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Your Avatar</Text>
            <ScrollView contentContainerStyle={styles.modalScroll}>
              <View style={styles.avatarOptionsContainer}>
                {avatarOptions.map((avatar, index) => (
                  <TouchableOpacity key={index} onPress={() => handleSelectAvatar(avatar)}>
                    <Image source={avatar} style={styles.avatarOption} />
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
            <TouchableOpacity onPress={closeAvatarModal} style={styles.cancelButton}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
    </MainContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    paddingTop: 40,
  },
  header: {
   
       flexDirection: "row",
       alignItems: "center",
       justifyContent: "space-between",
       marginBottom: hp(2),
  },
  topTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: 8,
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
    color: "#0EA5E9", // Tailwind's gray-600
fontFamily:"nunito_b",},
  nameContainer: {
    width: "91%",
    paddingHorizontal: 16,
  },
  nameLabel: {
    color: "#374151", // Tailwind's gray-700
    fontFamily:"Lalezar_400Regular"  ,
    marginBottom: 2,
    marginTop: 19,
    fontSize: 21,
  },
  nameInput: {
    borderWidth: 1,
    borderColor: "#D1D5DB", // Tailwind's gray-300
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    marginBottom: 16,
    fontFamily:"nunito_s",
  },
  saveButton: {
    backgroundColor: "#0EA5E9", // Tailwind's sky-500
    borderRadius: 9999,
    paddingHorizontal: 48,
    paddingVertical: 12,
    marginTop: 16,
  },
  saveButtonText: {
    color: "white",
    fontFamily: "lalezar",
    fontSize: 18,
    textAlign: "center",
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
