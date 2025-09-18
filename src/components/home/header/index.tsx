import { spacing } from '@/constants';
import { Text } from '@/ui';
import React from 'react';
import { StyleSheet } from 'react-native';

export const Header = () => {
  return (
    <Text txStyle="lgMedium" style={styles.text}>
      My Analytics
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
});
