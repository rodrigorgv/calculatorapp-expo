import { globalStyles } from '@/styles/global-styles';
import React from 'react';
import { Text, TextProps } from 'react-native';

//we have to make an extend from TextProps in order to pass the props to the Text component (in this case, the value of numberOfLines)
// ! when using extends, we dont have to specify the props again like the children prop
//? interface Props extends TextProps{
    //? children: string;
//? }

interface Props extends TextProps{
    variant?: 'h1' | 'h2';
}

//we have to spread the rest of the props to the Text component, in this case we named it rest
const ThemeText = ({ children, variant = 'h1', ...rest }: Props) => {
  return (
      <Text style={[{color: 'white', fontFamily: 'SpaceMono'},
        variant === 'h1' && globalStyles.mainResult,
        variant === 'h2' && globalStyles.subResult,
      ]} {...rest}>{children}</Text>
  )
}

export default ThemeText