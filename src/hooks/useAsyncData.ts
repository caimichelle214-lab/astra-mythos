import { useEffect, useState } from 'react';

export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: string };

export type AsyncResult<T> =
  | { status: 'loading'; retry: () => void; data?: undefined; error?: undefined }
  | { status: 'success'; data: T; retry: () => void; error?: undefined }
  | { status: 'error'; error: string; retry: () => void; data?: undefined };

export function useAsyncData<T>(loader: () => Promise<T>): AsyncResult<T> {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<AsyncState<T>>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading' });

    loader()
      .then((data) => {
        if (!cancelled) {
          setState({ status: 'success', data });
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setState({
            status: 'error',
            error: error instanceof Error ? error.message : 'Unknown data error',
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [loader, attempt]);

  const retry = () => setAttempt((current) => current + 1);

  if (state.status === 'loading') {
    return { status: 'loading', retry };
  }
  if (state.status === 'error') {
    return { status: 'error', error: state.error, retry };
  }
  return { status: 'success', data: state.data, retry };
}
