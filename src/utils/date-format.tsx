import { Dayjs } from 'dayjs';

export const dateFormat = (date: Dayjs) => {
  return date.format('DD/MM/YY');
};
