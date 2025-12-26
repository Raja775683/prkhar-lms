import { ArrowLeft, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../lib/api';
import { queryKeys } from '../lib/queryClient';

interface AttendanceStatistics {
  overallPercentage: number;
  totalClasses: number;
  attendedClasses: number;
  courseWiseAttendance: Array<{
    courseId: number;
    courseCode: string;
    courseName: string;
    present: number;
    total: number;
    percentage: number;
  }>;
}

const gradients = [
  'from-purple-500 to-pink-500',
  'from-blue-500 to-cyan-500',
  'from-green-500 to-emerald-500',
  'from-orange-500 to-amber-500',
  'from-pink-500 to-rose-500',
  'from-yellow-500 to-orange-500',
];

export function Attendance() {
  const navigate = useNavigate();

  const { data: statistics, isLoading, error } = useQuery<AttendanceStatistics>({
    queryKey: queryKeys.attendance.statistics,
    queryFn: () => apiClient.get('/attendance/statistics'),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a] pb-6">
        <div className="sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 z-10">
          <div className="flex items-center gap-4 p-6">
            <button 
              onClick={() => navigate('/')} 
              className="p-2 hover:bg-white/5 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl">Attendance</h1>
              <p className="text-sm text-gray-400">Loading...</p>
            </div>
          </div>
        </div>
        <div className="px-6 pt-6 space-y-6">
          <div className="bg-[#1a1a1a] rounded-3xl p-8 animate-pulse">
            <div className="h-20 bg-gray-700 rounded mb-4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a] pb-6">
        <div className="sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 z-10">
          <div className="flex items-center gap-4 p-6">
            <button 
              onClick={() => navigate('/')} 
              className="p-2 hover:bg-white/5 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl">Attendance</h1>
              <p className="text-sm text-red-400">Error loading attendance</p>
            </div>
          </div>
        </div>
        <div className="px-6 pt-6">
          <div className="bg-red-500/10 border border-red-500/20 rounded-3xl p-6 text-center">
            <p className="text-red-400">Failed to load attendance data. Please try again.</p>
          </div>
        </div>
      </div>
    );
  }

  const overallPercentage = statistics?.overallPercentage || 0;
  const totalClasses = statistics?.totalClasses || 0;
  const attendedClasses = statistics?.attendedClasses || 0;
  const courseWise = statistics?.courseWiseAttendance || [];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a] pb-6">
      {/* Header */}
      <div className="sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 z-10">
        <div className="flex items-center gap-4 p-6">
          <button 
            onClick={() => navigate('/')} 
            className="p-2 hover:bg-white/5 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl">Attendance</h1>
            <p className="text-sm text-gray-400">Track your presence</p>
          </div>
        </div>
      </div>

      <div className="px-6 pt-6 space-y-6">
        {/* Overall Attendance Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-600 via-green-500 to-emerald-500 p-8 shadow-2xl shadow-green-500/30">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16" />
          
          <div className="relative text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 mb-4">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs">Overall Performance</span>
            </div>
            <div className="text-7xl mb-2">{overallPercentage.toFixed(0)}%</div>
            <div className="text-lg opacity-90 mb-1">Total Attendance</div>
            <div className="text-sm opacity-75">{attendedClasses} out of {totalClasses} classes attended</div>
          </div>
        </div>

        {/* Subject-wise Attendance */}
        {courseWise.length > 0 && (
          <div>
            <h2 className="text-xl mb-4">Subject Breakdown</h2>
            <div className="space-y-4">
              {courseWise.map((subject, index) => {
                const gradient = gradients[index % gradients.length];
                return (
                  <div 
                    key={subject.courseId} 
                    className="group relative overflow-hidden bg-[#1a1a1a] rounded-3xl p-5 hover:bg-[#202020] transition-all duration-300 shadow-lg hover:shadow-2xl"
                  >
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${gradient} opacity-5 rounded-full -mr-16 -mt-16 group-hover:opacity-10 transition-opacity`} />
                    
                    <div className="relative">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-sm flex-1 pr-4 leading-relaxed">{subject.courseName || subject.courseCode}</h3>
                        <div className="flex flex-col items-end">
                          <span className={`text-2xl bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                            {subject.percentage.toFixed(0)}%
                          </span>
                          <span className="text-xs text-gray-500 mt-1">
                            {subject.present}/{subject.total}
                          </span>
                        </div>
                      </div>
                      
                      <div className="relative h-2 bg-[#0a0a0a] rounded-full overflow-hidden">
                        <div
                          className={`absolute inset-y-0 left-0 bg-gradient-to-r ${gradient} rounded-full transition-all duration-1000 shadow-lg`}
                          style={{ width: `${subject.percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {courseWise.length === 0 && (
          <div className="bg-[#1a1a1a] rounded-3xl p-8 text-center">
            <p className="text-gray-400">No attendance records found</p>
          </div>
        )}
      </div>
    </div>
  );
}
