import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, Pressable } from "react-native";
import { hp, wp } from "../helpers/common"

const Input = (props) => {
    return (
        <View style={[styles.inputContainer, props.containerStyles && props.containerStyles]}>
            {
            props.icon && props.icon
            }
            <TextInput
                style={{flex: 1}}

                ref={props.inputRef && props.inputRef} 
                placeholderTextColor="#B0B0B0"
                {...props}
            />
        </View>
    )
}

export default Input

const styles = StyleSheet.create({
    inputContainer: {
        width: "100%",
        height: hp(8),
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 0.4,
        borderColor: "#ddd,",
        borderCurve: 'continuous',
        backgroundColor: "white",
        paddingHorizontal: wp(3),
        borderRadius: 10,
        marginBottom: hp(2),

    },
})