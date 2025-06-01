import { View, Text } from "react-native";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";


const ScreenWrapper = ({ children, bg  }) => {
    const {top} = useSafeAreaInsets();
    return (
        <View style={{flex: 1, backgroundColor: bg}}>
            {children}
        </View>
    );
}

export default ScreenWrapper;