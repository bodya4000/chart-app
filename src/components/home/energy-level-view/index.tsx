import { globalStyles, spacing } from '@/constants';
import { Switch, Text } from '@/ui';
import { dateFormat } from '@/utils/date-format';
import dayjs from 'dayjs';
import React, { useRef, useState, useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { CalendarModal } from './calendar-modal';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { EnergyChart } from './chart';

const maxDay = dayjs('2025-01-22');

const defaultOptions = [
  { id: maxDay.subtract(1, 'day').toString(), label: 'YESTERDAY' },
  { id: maxDay.toString(), label: 'TODAY' },
];

export const EnergyLevelView = () => {
  const calendarRef = useRef<BottomSheetModal>(null);

  const openCalendar = () => {
    calendarRef.current?.present();
  };
  const closeCalendar = () => {
    calendarRef.current?.dismiss();
  };

  const [day, setDay] = useState(maxDay.subtract(2, 'day'));
  const [pickerDate, setPickerDate] = useState(maxDay.subtract(2, 'day'));

  const options = useMemo(
    () => [
      { id: pickerDate.toString(), label: dateFormat(pickerDate) },
      ...defaultOptions,
    ],
    [day],
  );

  const onSwitchTap = ({ id }: { id: string }) => {
    if (id === pickerDate.toString() && id === day.toString()) {
      openCalendar();
    } else {
      setDay(dayjs(id));
    }
  };

  const onDateChange = (date: Date) => {
    const d = dayjs(date);
    const yesterday = maxDay.subtract(1, 'day').startOf('day');
    const today = maxDay.startOf('day');

    if (d.isSame(today, 'day')) {
      setDay(dayjs(options[options.length - 1].id));
    } else if (d.isSame(yesterday, 'day')) {
      setDay(dayjs(options[options.length - 2].id));
    } else {
      setDay(d);
      setPickerDate(d);
    }
  };

  return (
    <Pressable onPress={closeCalendar} style={[globalStyles.spacer]}>
      <Text txStyle="xl3Bold" style={[globalStyles.screenContainer]}>
        Energy level
      </Text>

      <Switch
        style={[styles.switch, globalStyles.screenContainer]}
        onChange={onSwitchTap}
        selectedId={day.toString()}
        options={options}
      />

      <EnergyChart date={day} />

      <CalendarModal
        date={day.toDate()}
        onDateChange={onDateChange}
        ref={calendarRef}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  switch: {
    marginTop: spacing.lg,
  },
});
