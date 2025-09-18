import { globalStyles } from '@/constants';
import React, { PropsWithChildren } from 'react';
import { ViewStyle, StyleProp } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Props extends PropsWithChildren {
  style?: StyleProp<ViewStyle>;
}

export const Screen = ({ style, children }: Props) => {
  return (
    <LinearGradient
      colors={['#070709', '#161038']}
      locations={[0, 0.8]}
      style={[style, globalStyles.spacer]}
    >
      <SafeAreaView style={globalStyles.spacer}>{children}</SafeAreaView>
    </LinearGradient>
  );
};
