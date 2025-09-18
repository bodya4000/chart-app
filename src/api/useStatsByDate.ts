import { useEffect, useState } from 'react';
import StatsClient, { DataPoint } from '@/api/stats-client';

export const useStatsByDate = (day: string) => {
  console.log('day: ', day);

  const [data, setData] = useState<DataPoint[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    StatsClient.getStatsByDate(day, controller.signal)
      .then(res => {
        if (!controller.signal.aborted) {
          setData(res);
          setLoading(false);
        }
      })
      .catch(err => {
        if (!controller.signal.aborted) {
          console.error(err);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [day]);

  return { data, loading };
};
