import dayjs, { Dayjs } from 'dayjs';

export type DataPoint = {
  date: string;
  value: 'Low' | 'High' | 'Medium';
};

const data: DataPoint[] = [
  { date: '2025-01-20T11:23:00Z', value: 'Low' },
  { date: '2025-01-20T12:23:00Z', value: 'High' },
  { date: '2025-01-20T13:33:00Z', value: 'Low' },
  { date: '2025-01-20T13:38:00Z', value: 'Medium' },
  { date: '2025-01-20T17:38:00Z', value: 'High' },
  { date: '2025-01-21T11:23:00Z', value: 'High' },
  { date: '2025-01-21T12:23:00Z', value: 'Low' },
  { date: '2025-01-21T13:33:00Z', value: 'Medium' },
  { date: '2025-01-21T13:38:00Z', value: 'High' },
  { date: '2025-01-21T17:38:00Z', value: 'Medium' },
  { date: '2025-01-22T11:23:00Z', value: 'Medium' },
  { date: '2025-01-22T12:38:00Z', value: 'Low' },
  { date: '2025-01-22T13:38:00Z', value: 'Medium' },
  { date: '2025-01-22T13:33:00Z', value: 'High' },
  { date: '2025-01-22T17:38:00Z', value: 'Low' },
];

class StatsClient {
  async getStatsByDate(day: Dayjs): Promise<DataPoint[]> {
    return new Promise(resolve => {
      setTimeout(() => {
        const filtered = data.filter(dp => dayjs(dp.date).isSame(day, 'day'));
        resolve(filtered);
      }, 500 + Math.random() * 0);
    });
  }
}

export default new StatsClient();
