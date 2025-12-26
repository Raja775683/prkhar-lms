import { useNavigate } from 'react-router-dom';
import { FileText, GraduationCap, Calendar, DollarSign, Clock, MapPin } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../lib/api';
import { queryKeys } from '../lib/queryClient';

interface DashboardData {
  nextClass: {
    date: string;
    time: string;
    subject: string;
    room: string;
  } | null;
  assignments: {
    pending: number;
    upcoming: number;
  };
  attendance: {
    percentage: number;
    totalClasses: number;
    attendedClasses: number;
  };
  events: {
    upcoming: number;
    today: number;
  };
  fees: {
    status: string;
    amount: number | null;
    dueDate: string | null;
  };
}

export function Home() {
  const navigate = useNavigate();

  const { data: dashboardData, isLoading, error } = useQuery<DashboardData>({
    queryKey: queryKeys.dashboard,
    queryFn: () => apiClient.get('/dashboard'),
  });

  const stats = [
    {
      icon: FileText,
      label: 'Assignments',
      value: dashboardData?.assignments.pending?.toString() || '0',
      subtitle: 'Pending',
      gradient: 'from-blue-500 to-cyan-500',
      path: '/assignments',
    },
    {
      icon: GraduationCap,
      label: 'Attendance',
      value: dashboardData?.attendance.percentage?.toFixed(0) + '%' || '0%',
      subtitle: 'This Semester',
      gradient: 'from-green-500 to-emerald-500',
      path: '/attendance',
    },
    {
      icon: Calendar,
      label: 'Events',
      value: dashboardData?.events.upcoming?.toString() || '0',
      subtitle: 'Upcoming',
      gradient: 'from-orange-500 to-amber-500',
      path: '/events',
    },
    {
      icon: DollarSign,
      label: 'Fees',
      value: dashboardData?.fees.status === 'paid' ? 'Paid' : 'Pending',
      subtitle: dashboardData?.fees.status === 'paid' ? 'All Clear' : 'Due',
      gradient: 'from-purple-500 to-pink-500',
      path: '/fees',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a]">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-gray-400 text-sm mb-1">Welcome back,</p>
            <h1 className="text-3xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              {dashboardData?.nextClass ? 'Raja' : 'Student'}
            </h1>
          </div>
          <button 
            onClick={() => navigate('/profile')}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xl shadow-lg shadow-purple-500/30"
          >
            👨‍🎓
          </button>
        </div>
      </div>
      
      <div className="px-6 space-y-6">
        {/* Next Class Card */}
        {isLoading ? (
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500 p-6 shadow-2xl shadow-purple-500/30">
            <div className="animate-pulse">
              <div className="h-4 bg-white/20 rounded w-24 mb-4"></div>
              <div className="h-8 bg-white/20 rounded w-48 mb-3"></div>
              <div className="h-4 bg-white/20 rounded w-32 mb-2"></div>
              <div className="h-4 bg-white/20 rounded w-full"></div>
            </div>
          </div>
        ) : dashboardData?.nextClass ? (
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500 p-6 shadow-2xl shadow-purple-500/30">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 mb-4">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <span className="text-xs text-white">Next Class</span>
              </div>
              <h2 className="text-2xl mb-2">{dashboardData.nextClass.date}</h2>
              <div className="flex items-center gap-2 text-white/90 mb-3">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{dashboardData.nextClass.time}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-white/90 leading-relaxed">
                  {dashboardData.nextClass.subject}
                  {dashboardData.nextClass.room && ` - ${dashboardData.nextClass.room}`}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-600 via-gray-500 to-gray-400 p-6 shadow-2xl">
            <div className="text-center text-white/80">
              <p className="text-lg">No upcoming classes</p>
            </div>
          </div>
        )}

        {/* Quick Stats Header */}
        <div>
          <h2 className="text-xl mb-4">Quick Overview</h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 pb-6">
          {stats.map((stat) => (
            <button
              key={stat.label}
              onClick={() => navigate(stat.path)}
              className="group relative overflow-hidden bg-[#1a1a1a] rounded-3xl p-6 hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-2xl"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              <div className="relative">
                <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${stat.gradient} mb-4 shadow-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                
                <div className="text-left">
                  <div className="text-3xl mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-400 mb-0.5">{stat.label}</div>
                  <div className="text-xs text-gray-500">{stat.subtitle}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}