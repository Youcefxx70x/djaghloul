// HeaderBar.tsx
import { View } from 'react-native';

const HeaderBar = ({ first, middle, last }:any) => {
  return (
    <View className="flex-row items-center justify-between bg-white px-4 py-2 mt-1  border-slate-200">
      {/* First Section */}
      <View className="flex-1 items-start">{first || <View className="flex-1" />}</View>
      
      {/* Middle Section */}
      <View className="flex-2 items-center max-w-[60%]">{middle || <View className="flex-1" />}</View>
      
      {/* Last Section */}
      <View className="flex-1 items-end">{last || <View className="flex-1" />}</View>
    </View>
  );
};

export default HeaderBar;