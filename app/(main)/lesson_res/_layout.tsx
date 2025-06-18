import {Slot} from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';



const Layout = () => {
    return (
        <>
        
        <Slot/>
        <StatusBar  backgroundColor="white" style="light" />
        </>
    );
}


export default Layout;