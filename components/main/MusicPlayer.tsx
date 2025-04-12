import React,{useEffect} from 'react';
import { StyleSheet, View } from 'react-native';
import { Audio } from 'expo-av';
import { useState } from 'react';
import { Button } from 'react-native';
import { Music, Music3Icon, Music4Icon, MusicIcon, SoupIcon, Voicemail } from 'lucide-react-native';


const MusicPlayer = () => {
    const [sound, setSound] = useState<any>(null);

    async function playSound() {
        
        const { sound} = await Audio.Sound.createAsync(
            require('../../assets/music/happy.mp3') // Replace with your audio URL or local file
        );
        

        setSound(sound);

        sound?await sound.playAsync():setSound(null);;
      }
    const stopSound=()=>{
        sound?sound.stopAsync():null;
        setSound(null);
    }

      useEffect(() => {
        return sound
          ? () => {
              sound.unloadAsync();
              setSound(null);
            }
          : undefined;
      }, [sound]);
    return (
        <View className="items-center">
            <Music4Icon size={38} color={sound?"green":`black`} onPress={!sound?playSound:stopSound}/>
        </View>
    );
}



export default MusicPlayer;
