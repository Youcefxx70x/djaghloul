import React from 'react';
import { StyleSheet, View } from 'react-native';
import LottieView from 'lottie-react-native';
import MainContainer from '~/components/common/MainContainer';
const LoadingLottie = () => {
    return (
        <MainContainer>
               <View className="flex-1 items-center justify-center">
                <LottieView  source={require("@/assets/lotties/loading.json")} autoPlay loop style={{justifyContent: 'center', alignItems: 'center',width:"100%",height:"50%" }}/>
            </View>
        </MainContainer>  
    );
}

const styles = StyleSheet.create({})

export default LoadingLottie;
