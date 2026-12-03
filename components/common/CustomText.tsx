// CustomText.tsx
import React, { useContext } from 'react';
import { Text, TextProps } from 'react-native';
import { TextClassContext } from '~/components/ui/text';

const CustomText = (props: TextProps & { className?: string }) => {
  const contextClass = useContext(TextClassContext);
  // Combine the context class with any className passed in.
  const combinedClassName = [contextClass, props.className].filter(Boolean).join(' ');
  return <Text {...props} className={combinedClassName} />;
};

export default CustomText;
