{/* prettier-ignore */}

import { useStatsByDate } from '@/api';
import { colors, globalStyles, radius, spacing } from '@/constants';
import { dateFormat } from '@/utils/date-format';
import { Dayjs } from 'dayjs';
import React, { useMemo } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import LinearGradient from 'react-native-linear-gradient';

interface Props {
  date: Dayjs;
}

const valueMap = {
  Low: 1.2,
  Medium: 2.5,
  High: 4,
} as const;

const getPointerColors = (value: number) => {
  if (value >= 2.5) return ['#31E1FD', '#31E1FD'];
  if (value < 0.5) return ['#FF5395', '#FF5395'];
  if (value < 1.4) return ['#9873C6', '#9873C6'];
  if (value >= 1.4) return ['#2b80c1ff', '#9873C6'];
  return ['#9D4EDD', '#9D4EDD'];
};

export const EnergyChart = ({ date }: Props) => {
  console.log(date.toString());

  const { data, loading } = useStatsByDate(date.toString());

  const chartData = useMemo(() => {
    const raw = data.map(dp => ({
      value: valueMap[dp.value] - 1,
      label: new Date(dp.date).getHours().toString(),
    }));
    return raw;
  }, [data, date]);

  return (
    <View
      key={date.toString()}
      style={[styles.container, globalStyles.screenContainer]}
    >
      <LineChart
        data={chartData}
        spacing={60}
        height={100}
        curved
        thickness={6}
        hideDataPoints
        animateOnDataChange
        bounces
        dashWidth={10}
        rulesType="dashed"
        rulesColor={colors.textGray}
        rulesThickness={1}
        lineGradient
        lineGradientStartColor="#31E1FD"
        lineGradientEndColor="#FF5395"
        yAxisExtraHeight={20}
        yAxisLabelTexts={['Low', 'Medium', 'High']}
        yAxisColor="transparent"
        yAxisTextStyle={{ color: colors.textGray, bottom: 10 }}
        yAxisLabelContainerStyle={{ justifyContent: 'flex-start' }}
        yAxisOffset={0}
        yAxisLabelWidth={60}
        xAxisLabelTextStyle={{ display: 'none' }}
        xAxisColor="transparent"
        areaChart
        startFillColor="#31E1FD"
        endFillColor="#FF5395"
        startOpacity={0.4}
        endOpacity={0.4}
        pointerConfig={{
          showPointerStrip: false,
          pointerComponent: (items: any) => {
            const value = items?.value ?? 0;
            const colors = getPointerColors(value);
            return (
              <LinearGradient
                colors={colors}
                style={{
                  borderRadius: radius.lg,
                  width: 14,
                  height: 14,
                }}
              />
            );
          },
        }}
        maxValue={3}
        noOfSections={2}
      />

      {loading && (
        <View style={styles.overlay}>
          <ActivityIndicator size="large" color="white" />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    padding: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.bgGray,
    position: 'relative',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: radius.lg,
  },
});
