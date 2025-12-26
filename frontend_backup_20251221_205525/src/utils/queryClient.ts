import { QueryClient } from '@tanstack/react-query';
import { errorMiddleware } from './errorMiddleware';
import { logger } from './logger';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        if (failureCount < 3) {
          return true;
        }
        return false;
      },
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes (renamed from cacheTime in v5)
    },
    mutations: {
      // Error handling moved to individual mutations
    },
  },
});

// Query keys
export const queryKeys = {
  auth: {
    user: 'auth-user',
    profile: 'auth-profile',
  },
  students: {
    all: 'students',
    details: (id: string) => ['student', id],
    courses: (id: string) => ['student-courses', id],
  },
  courses: {
    all: 'courses',
    details: (id: string) => ['course', id],
    students: (id: string) => ['course-students', id],
  },
  assignments: {
    all: 'assignments',
    details: (id: string) => ['assignment', id],
    submissions: (id: string) => ['assignment-submissions', id],
  },
  events: {
    all: 'events',
    details: (id: string) => ['event', id],
    calendar: 'events-calendar',
  },
} as const;

// Cache invalidation helpers
export const invalidateQueries = {
  auth: () => {
    queryClient.invalidateQueries({ queryKey: [queryKeys.auth.user] });
    queryClient.invalidateQueries({ queryKey: [queryKeys.auth.profile] });
  },
  student: (id?: string) => {
    if (id) {
      queryClient.invalidateQueries({ queryKey: queryKeys.students.details(id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.students.courses(id) });
    }
    queryClient.invalidateQueries({ queryKey: [queryKeys.students.all] });
  },
  course: (id?: string) => {
    if (id) {
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.details(id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.students(id) });
    }
    queryClient.invalidateQueries({ queryKey: [queryKeys.courses.all] });
  },
  assignment: (id?: string) => {
    if (id) {
      queryClient.invalidateQueries({ queryKey: queryKeys.assignments.details(id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.assignments.submissions(id) });
    }
    queryClient.invalidateQueries({ queryKey: [queryKeys.assignments.all] });
  },
  event: (id?: string) => {
    if (id) {
      queryClient.invalidateQueries({ queryKey: queryKeys.events.details(id) });
    }
    queryClient.invalidateQueries({ queryKey: [queryKeys.events.all] });
    queryClient.invalidateQueries({ queryKey: [queryKeys.events.calendar] });
  },
}; 