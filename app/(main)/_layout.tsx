import { Slot } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { MainContextProvider } from '~/providers/MainContextProvider';

const Layout = () => {
    return (
        <MainContextProvider>
            <Slot/>
       </MainContextProvider>
    );
}

const styles = StyleSheet.create({})

export default Layout;
