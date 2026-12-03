import { useEffect, useState, useRef } from 'react';
import { Audio } from 'expo-av';

export function useSoundEffect(source: any) {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const soundRef = useRef<Audio.Sound | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Set up audio system once
    const setupAudio = async () => {
      try {
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
        });
      } catch (error) {
        console.error('Error setting audio mode:', error);
      }
    };
    
    setupAudio();
    
    let isMounted = true;
    
    const loadSound = async () => {
      try {
        // Unload previous sound if it exists
        if (soundRef.current) {
          await soundRef.current.unloadAsync();
        }
        
        const { sound: newSound } = await Audio.Sound.createAsync(
          source,
          { shouldPlay: false, volume: 1.0 },
          null,
          false
        );
        
        if (isMounted) {
          soundRef.current = newSound;
          setSound(newSound);
          setIsLoaded(true);
        } else {
          await newSound.unloadAsync();
        }
      } catch (error) {
        console.error('Failed to load sound:', error);
      }
    };

    loadSound();

    return () => {
      isMounted = false;
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, [source]);

  const play = async () => {
    try {
      if (soundRef.current && isLoaded) {
        const status = await soundRef.current.getStatusAsync();
        if (status.isLoaded) {
          // Stop first if it's already playing
          if (status.isPlaying) {
            await soundRef.current.stopAsync();
          }
          
          await soundRef.current.setPositionAsync(0);
          await soundRef.current.playAsync();
          return true; // Successfully played
        }
      }
      return false; // Couldn't play
    } catch (error) {
      console.error('Failed to play sound:', error);
      return false;
    }
  };

  return { play, isLoaded };
}