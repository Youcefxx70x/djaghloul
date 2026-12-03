import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import ExitModal from '@/features/lesson/dialogs/ExitModal';
import HeartsModal from '@/features/lesson/dialogs/HeartsModal';

const Layout = () => {
  return (
    <>
      <ExitModal />
      <HeartsModal />
      <Slot />
      <StatusBar backgroundColor="white" style="light" />
    </>
  );
};

export default Layout;
