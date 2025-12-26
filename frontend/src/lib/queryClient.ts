import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: (failureCount, error: any) => {
        // Don't retry on 4xx errors
        if (error?.response?.status >= 400 && error?.response?.status < 500) {
          return false;
        }
        return failureCount < 3;
      },
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes
    },
    mutations: {
      retry: false,
    },
  },
});

// Query keys
export const queryKeys = {
  auth: {
    user: ['auth', 'user'],
    profile: ['auth', 'profile'],
  },
  dashboard: ['dashboard'],
  assignments: {
    all: ['assignments'],
    byCourse: (courseId: string) => ['assignments', 'course', courseId],
    detail: (id: string) => ['assignments', id],
  },
  attendance: {
    all: ['attendance'],
    statistics: ['attendance', 'statistics'],
    byCourse: (courseId: string) => ['attendance', 'course', courseId],
  },
  events: {
    all: ['events'],
    upcoming: ['events', 'upcoming'],
    detail: (id: string) => ['events', id],
  },
  fees: {
    all: ['fees'],
    status: ['fees', 'status'],
  },
  students: {
    profile: ['students', 'profile'],
  },
  schedules: {
    weekly: (studentId: string) => ['schedules', 'weekly', studentId],
    dayWise: (studentId: string) => ['schedules', 'dayWise', studentId],
  },
} as const;

