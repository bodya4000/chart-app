import { colors } from '@/constants';
import React from 'react';
import { Text as RNText, TextProps, StyleSheet } from 'react-native';

const txStyles = StyleSheet.create({
  // small
  smMedium: {
    fontSize: 14,
    fontFamily: 'SFProText-Medium',
  },
  smRegular: {
    fontSize: 14,
    fontFamily: 'SFProText-Regular',
  },

  // medium
  mdMedium: {
    fontSize: 16,
    fontFamily: 'SFProText-Medium',
  },
  mdRegular: {
    fontSize: 16,
    fontFamily: 'SFProText-Regular',
  },
  mdBold: {
    fontSize: 16,
    fontFamily: 'SFProText-Bold',
  },

  // large
  lgMedium: {
    fontSize: 20,
    fontFamily: 'SFProText-Medium',
  },
  lgRegular: {
    fontSize: 20,
    fontFamily: 'SFProText-Regular',
  },
  lgBold: {
    fontSize: 20,
    fontFamily: 'SFProText-Bold',
  },

  xl3Bold: {
    fontSize: 32,
    fontFamily: 'SFProText-Bold',
  },
});

type TxStyle = keyof typeof txStyles;

interface TextDisplayProps extends TextProps {
  txStyle?: TxStyle;
  color?: string;
  children?: React.ReactNode;
}

export const Text = ({
  txStyle = 'mdRegular',
  color = colors.textWhite,
  children,
  style,
  ...rest
}: TextDisplayProps) => {
  return (
    <RNText style={[txStyles[txStyle], style, { color }]} {...rest}>
      {children}
    </RNText>
  );
};
