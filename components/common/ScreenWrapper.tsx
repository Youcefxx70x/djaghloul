import React from "react";
import { View } from "react-native";

type ScreenWrapperProps = {
  children: React.ReactNode;
  bg?: string;
};

const ScreenWrapper = ({ children, bg }: ScreenWrapperProps) => {
  return <View style={{ flex: 1, backgroundColor: bg }}>{children}</View>;
};

export default ScreenWrapper;
