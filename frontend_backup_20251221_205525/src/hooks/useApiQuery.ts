import { useQuery, useMutation, UseQueryOptions, UseQueryResult, UseMutationOptions, UseMutationResult } from '@tanstack/react-query';
import { apiClient } from '../utils/api';
import { useAppSelector } from '../store';
import { logger } from '../utils/logger';

interface UseApiQueryOptions<T> extends Omit<UseQueryOptions<T>, 'queryKey' | 'queryFn'> {
  onError?: (error: unknown) => void;
  showError?: boolean;
}

export function useApiQuery<T>(
  key: string | string[],
  url: string,
  options?: UseApiQueryOptions<T>
): UseQueryResult<T> {
  const token = useAppSelector((state) => state.auth.token);
  const { showError = true, onError, ...queryOptions } = options || {};

  return useQuery<T>({
    queryKey: Array.isArray(key) ? key : [key],
    queryFn: async () => {
      try {
        logger.debug('API Query', { url, key });
        return await apiClient.get<T>(url);
      } catch (error) {
        logger.error('API Query Error', { url, key, error });
        if (showError) {
          // Error will be handled by the error middleware
          throw error;
        }
        onError?.(error);
        throw error;
      }
    },
    ...queryOptions,
    enabled: !!token && queryOptions?.enabled !== false,
    retry: (failureCount, error) => {
      if (failureCount < 3) {
        return true;
      }
      return false;
    },
  });
}

export function useApiMutation<T, V = unknown>(
  url: string,
  method: 'post' | 'put' | 'delete' = 'post',
  options?: Omit<UseMutationOptions<T, unknown, V>, 'mutationFn'>
): UseMutationResult<T, unknown, V> {
  const { onError, ...mutationOptions } = options || {};

  return useMutation<T, unknown, V>({
    mutationFn: async (variables: V) => {
      try {
        logger.debug('API Mutation', { url, method });
        switch (method) {
          case 'post':
            return await apiClient.post<T>(url, variables);
          case 'put':
            return await apiClient.put<T>(url, variables);
          case 'delete':
            return await apiClient.delete<T>(url);
          default:
            throw new Error(`Unsupported method: ${method}`);
        }
      } catch (error) {
        logger.error('API Mutation Error', { url, method, error });
        if (onError) {
          onError(error, variables, undefined);
        }
        throw error;
      }
    },
    ...mutationOptions,
  });
} 