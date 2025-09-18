import { colors } from '@/constants';
import React, { useEffect, useMemo, useRef } from 'react';
import {
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
  TouchableOpacity,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Text } from '../text';

interface Option {
  id: string;
  label: string;
}

interface ToggleSwitchProps {
  options: Option[];
  selectedId: string;
  onChange?: (_: Option) => void;
  optionWidth?: number;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  selectedTextStyle?: StyleProp<TextStyle>;
  backgroundColor?: string;
  highlightColor?: string;
}

export function Switch({
  options,
  selectedId,
  onChange = () => {},
  style,
  textStyle,
  selectedTextStyle,
  backgroundColor = colors.bgGray,
  highlightColor = colors.bgPurple,
}: ToggleSwitchProps) {
  const renderCounter = useRef(-1);
  renderCounter.current++;
  const index = options.findIndex(o => o.id === selectedId);

  const optionWidth = useMemo(() => {
    const minWidth = 36;
    const maxOptionLen = options.reduce((acc, op) => {
      if (op.label.length > acc) {
        return op.label.length;
      }
      return acc;
    }, 0);
    const avgCharWidth = 12;
    return Math.max(maxOptionLen * avgCharWidth, minWidth);
  }, [options]);

  const translateX = useSharedValue(index * optionWidth);
  const animating = useSharedValue(false);

  useEffect(() => {
    if (index >= 0) {
      animating.value = true;
      const duration = 200;
      translateX.value = withTiming(index * optionWidth, { duration }, () => {
        animating.value = false;
      });
    }
  }, [selectedId, optionWidth, options]);

  const animatedCircleStyles = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    width: optionWidth,
  }));

  const handleChange = (option: Option) => {
    if (animating.value) return;
    // if (selectedId == option.id) return;
    onChange(option);
  };

  return (
    <View style={[styles.container, { backgroundColor }, style]}>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.highlight,
          { backgroundColor: highlightColor, borderRadius: 20 },
          animatedCircleStyles,
        ]}
      />
      {options.map((option, i) => {
        const isSelected = option.id === selectedId;
        return (
          <TouchableOpacity
            key={option.id}
            onPress={() => handleChange(option)}
            style={{ zIndex: 2 }}
            hitSlop={{ top: 100, bottom: 10, left: 10, right: 10 }}
          >
            <View style={[styles.option, { width: optionWidth }]}>
              <Text
                txStyle={isSelected ? 'mdMedium' : 'mdRegular'}
                color={colors.textWhite}
                style={[
                  textStyle,
                  isSelected && styles.selectedText,
                  isSelected && selectedTextStyle,
                ]}
              >
                {option.label}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    alignSelf: 'flex-start',
  },
  option: {
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedText: {
    color: '#fff',
  },
  highlight: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    zIndex: 1,
  },
});
