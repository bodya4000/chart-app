import { globalStyles, spacing } from '@/constants';
import { Switch, Text } from '@/ui';
import { dateFormat } from '@/utils/date-format';
import dayjs from 'dayjs';
import React, { useRef, useState, useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { CalendarModal } from './calendar-modal';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

const maxDay = dayjs('2025-01-22');

const defaultOptions = [
  { id: dateFormat(maxDay.subtract(1, 'day')), label: 'YESTERDAY' },
  { id: 'today', label: 'TODAY' },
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
  const [selected, setSelected] = useState('today');

  const options = useMemo(
    () => [{ id: dateFormat(day), label: dateFormat(day) }, ...defaultOptions],
    [day],
  );

  const onSwitchTap = ({ id }: { id: string }) => {
    if (id === dateFormat(day) && selected === dateFormat(day)) {
      openCalendar();
    } else {
      setSelected(id);
    }
  };

  const onDateChange = (date: Date) => {
    const d = dayjs(date);
    setDay(d);
    setSelected(dateFormat(d));
  };

  return (
    <Pressable onPress={closeCalendar} style={[globalStyles.spacer]}>
      <Text txStyle="xl3Bold" style={[globalStyles.screenContainer]}>
        Energy level
      </Text>

      <Switch
        style={[styles.switch, globalStyles.screenContainer]}
        onChange={onSwitchTap}
        selectedId={selected}
        options={options}
      />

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
