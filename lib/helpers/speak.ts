import { Platform } from 'react-native';
import * as Speech from 'expo-speech';

const ARABIC_VOICE_CONFIG = {
  iosVoice: 'com.apple.ttsbundle.Maged', // Young female Arabic voice on iOS
  androidParams: {
    language: 'ar-SA', // Saudi Arabic tends to have better voice options
    pitch: 1.85,       // Extra high pitch for playful sound
    rate: 0.92,        // Slightly slower for clarity
    gender: 'female'   // Explicitly request female voice
  }
};

const speak = async (text: string) => {
  try {
    Speech.stop();
    
    // Platform-specific voice configuration
    const options = Platform.select({
      ios: {
        voice: ARABIC_VOICE_CONFIG.iosVoice,
        pitch: ARABIC_VOICE_CONFIG.androidParams.pitch,
        rate: ARABIC_VOICE_CONFIG.androidParams.rate
      },
      android: {
        language: ARABIC_VOICE_CONFIG.androidParams.language,
        pitch: ARABIC_VOICE_CONFIG.androidParams.pitch,
        rate: ARABIC_VOICE_CONFIG.androidParams.rate,
        // Workaround for Android voice selection
        onVoiceLoad: async () => {
          const voices = await Speech.getAvailableVoicesAsync();
          const kiddyVoice = voices.find(v => 
            v.language === 'ar-SA' && 
            v.name.toLowerCase().includes('female')
          );
          if (kiddyVoice) return { voice: kiddyVoice.identifier };
        }
      }
    });

    await Speech.speak(text, options);
    
    // Debug: Log available voices
    /*Speech.getAvailableVoicesAsync().then(voices => {
      const arabicVoices = voices.filter(v => v.language.startsWith('ar'));
      console.log('Available Arabic Voices:', arabicVoices);
    });*/

  } catch (error) {
    console.error('Speech Error:', error);
  }
};

// Optional: Preload voices on app startup
let voiceCache: Speech.Voice[] = [];
/*Speech.getAvailableVoicesAsync().then(voices => {
  voiceCache = voices;
  console.log('Cached Voices:', voiceCache);
});*/

export default speak;