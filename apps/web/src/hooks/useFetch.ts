import { useCallback, useEffect, useState } from 'react';
import { ApiError } from '../api/request.ts';

export function useFetch<T>(fetcher: () => Promise<T>, enabled = true) {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error>();
  const [data, setData] = useState<T>();
  const [refreshCount, setRefreshCount] = useState(0);

  const refetch = useCallback(() => setRefreshCount((count) => count + 1), []);

  useEffect(() => {
    let ignore = false;
    if (enabled) {
      const fetchData = async () => {
        setError(undefined);
        setIsLoading(true);

        try {
          const response = await fetcher();
          if (!ignore) {
            setData(response);
            setIsLoading(false);
          }
        } catch (err) {
          if (!ignore) {
            setError(
              err instanceof ApiError
                ? err
                : new Error('Something went wrong, please try again'),
            );
            setIsLoading(false);
          }
        }
      };
      fetchData();
    }
    return () => {
      ignore = true;
    };
  }, [fetcher, enabled, refreshCount]);

  return { data, setData, error, isLoading, refetch };
}
