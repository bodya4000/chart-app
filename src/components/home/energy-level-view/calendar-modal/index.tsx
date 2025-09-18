import React, { forwardRef, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import DatePicker from 'react-native-date-picker';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { colors, spacing } from '@/constants';
import { Text } from '@/ui';
import dayjs from 'dayjs';

interface CalendarModalProps {
  date: Date;
  onDateChange: (date: Date) => void;
}

const maxDay = dayjs('2025-01-22');

export const CalendarModal = forwardRef<BottomSheetModal, CalendarModalProps>(
  ({ date, onDateChange }, ref) => {
    const snapPoints = useMemo(() => ['50%'], []);

    return (
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        backgroundStyle={styles.background}
      >
        <BottomSheetView style={styles.content}>
          <Text txStyle="xl3Bold">Select date</Text>
          <DatePicker
            date={date}
            onDateChange={onDateChange}
            mode="date"
            maximumDate={maxDay.toDate()} // ✅ обмеження
          />
        </BottomSheetView>
      </BottomSheetModal>
    );
  },
);

const styles = StyleSheet.create({
  background: {
    backgroundColor: colors.bgGray,
    borderRadius: 24,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
});
