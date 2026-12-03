
import  { cssInterop }   from 'nativewind';
import {  Loader2 } from 'lucide-react-native';
import { View } from 'react-native';

const Loading = () => {
    const Load = cssInterop(Loader2, {
        className: { target: 'style' }, // maps `className` to the native `style` prop
      });
    return (<View className="items-center"><Load color="lime" size={60} className="animate-spin mr-5"/></View>);
}



export default Loading;
