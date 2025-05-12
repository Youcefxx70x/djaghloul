import {Slot} from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Text } from 'react-native';
import  ExitModal  from '~/components/modals/ExitModal';
import HeartsModal from '~/components/modals/HeartsModal';


const Layout = () => {
    return (
        <>
        <ExitModal/>
        <HeartsModal/>
        <Slot/>
        <StatusBar  backgroundColor="white" style="light" />
        </>
    );
}


export default Layout;
