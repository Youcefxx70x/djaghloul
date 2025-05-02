import { useEffect, useState } from 'react';
import { Audio } from 'expo-av';

export function useSoundEffect(source:any) {
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  useEffect(() => {
    let isMounted = true;
    const loadSound = async () => {
      try {
        const { sound: loadedSound } = await Audio.Sound.createAsync(source);
        if (isMounted) {
          setSound(loadedSound);
        } else {
          await loadedSound.unloadAsync();
        }
      } catch (error) {
        console.error('Error loading sound:', error);
      }
    };

    loadSound();

    return () => {
      isMounted = false;
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, []);

  const play = async () => {
    if (sound) {
      try {
        await sound.setPositionAsync(0); // Reset to start
        await sound.playAsync();         // Play from beginning
      } catch (error) {
        console.error('Error playing sound:', error);
      }
    }
  };

  return { play };
}