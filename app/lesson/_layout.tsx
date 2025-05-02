import {Slot} from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Text } from 'react-native';
import  ExitModal  from '~/components/modals/ExitModal';


const Layout = () => {
    return (
        <>
        <ExitModal/>
        <Slot/>
        <StatusBar  backgroundColor="white" style="light" />
        </>
    );
}


export default Layout;
