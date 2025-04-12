
import ConfettiCannon from 'react-native-confetti-cannon';
import { Audio } from 'expo-av';
import { useContext, useState } from 'react';
import { AuthContext } from '../guard/SessionProvider';


const Confetti = () => {
    const [sound,setSound]=useState<any>(null)
    const {conf,setConf}=useContext(AuthContext)
    
    const playSound=async ()=>{
        const { sound:s} = await Audio.Sound.createAsync(
                    require('../../assets/music/Confetti Gun.mp3'))
        setSound(s);

        if(s)await s.playAsync()
    }
const stopSound = async ()=>{
    if(sound){
        await sound.stopAsync()
        await sound.unloadAsync()
        setSound(null)
        setConf(false)
    }
    
}
    
    return (
        conf&&<ConfettiCannon count={200} origin={{x: -10, y: 0}}  fallSpeed={4000} fadeOut={true} onAnimationStart={playSound}  onAnimationEnd={stopSound} />
    );
}



export default Confetti;
