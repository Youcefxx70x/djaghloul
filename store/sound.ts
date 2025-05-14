import { create } from 'zustand';
import { Audio } from 'expo-av';

interface SoundState {
  buttonSound: Audio.Sound | null;
  isLoaded: boolean;
  initializeSound: () => Promise<void>;
  playButtonSound: () => Promise<boolean>;
}

export const useSoundStore = create<SoundState>((set, get) => ({
  buttonSound: null,
  isLoaded: false,
  initializeSound: async () => {
    try {
      // Set audio mode
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
      });

      // Unload existing sound if any
      const existingSound = get().buttonSound;
      if (existingSound) {
        await existingSound.unloadAsync();
      }

      // Load new sound
      const { sound } = await Audio.Sound.createAsync(
        require('@/assets/sounds/button.wav'),
        { shouldPlay: false, volume: 1.0 },
        (status) => {
          if (status.isLoaded && !status.isPlaying) {
            set({ isLoaded: true }); // Update when playback stops
          }
        },
        false
      );

      set({ buttonSound: sound, isLoaded: true });
    } catch (error) {
      console.error('Failed to initialize sound:', error);
      set({ isLoaded: false });
    }
  },
  playButtonSound: async () => {
    try {
      const { buttonSound, isLoaded } = get();
      if (!buttonSound || !isLoaded) {
        console.log('Sound not loaded');
        return false;
      }

      const status = await buttonSound.getStatusAsync();
      if (!status.isLoaded) {
        console.log('Sound unloaded unexpectedly');
        return false;
      }
      if (status.isPlaying) {
            await buttonSound.stopAsync();
          }

      // Rewind and play (no need to stop for short sounds)
      await buttonSound.setPositionAsync(0);
      await buttonSound.playAsync();
      return true;
    } catch (error) {
      console.error('Failed to play sound:', error);
      return false;
    }
  },
}));