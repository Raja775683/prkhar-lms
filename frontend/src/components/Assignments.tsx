import { ArrowLeft, Clock, FileText, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../lib/api';
import { queryKeys } from '../lib/queryClient';
import { format } from 'date-fns';

interface Assignment {
  id: number;
  title: string;
  description: string;
  courseCode: string;
  courseName: string;
  dueDate: string;
  status: string;
  type: string;
}

function getGradientForStatus(status: string): string {
  switch (status) {
    case 'urgent':
    case 'overdue':
      return 'from-red-500 to-orange-500';
    case 'pending':
      return 'from-blue-500 to-cyan-500';
    default:
      return 'from-green-500 to-emerald-500';
  }
}

function getPriorityForStatus(status: string): string {
  switch (status) {
    case 'urgent':
    case 'overdue':
      return 'High';
    case 'pending':
      return 'Medium';
    default:
      return 'Low';
  }
}

export function Assignments() {
  const navigate = useNavigate();

  const { data: assignments = [], isLoading, error } = useQuery<Assignment[]>({
    queryKey: queryKeys.assignments.all,
    queryFn: () => apiClient.get('/assignments'),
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
            <div className="flex-1">
              <h1 className="text-2xl">Assignments</h1>
              <p className="text-sm text-gray-400">Loading...</p>
            </div>
          </div>
        </div>
        <div className="px-6 pt-6 space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-[#1a1a1a] rounded-3xl p-6 animate-pulse">
              <div className="h-4 bg-gray-700 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-700 rounded w-1/2"></div>
            </div>
          ))}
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
            <div className="flex-1">
              <h1 className="text-2xl">Assignments</h1>
              <p className="text-sm text-red-400">Error loading assignments</p>
            </div>
          </div>
        </div>
        <div className="px-6 pt-6">
          <div className="bg-red-500/10 border border-red-500/20 rounded-3xl p-6 text-center">
            <p className="text-red-400">Failed to load assignments. Please try again.</p>
          </div>
        </div>
      </div>
    );
  }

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
          <div className="flex-1">
            <h1 className="text-2xl">Assignments</h1>
            <p className="text-sm text-gray-400">{assignments.length} pending tasks</p>
          </div>
        </div>
      </div>

      <div className="px-6 pt-6 space-y-4">
        {assignments.length === 0 ? (
          <div className="bg-[#1a1a1a] rounded-3xl p-8 text-center">
            <FileText className="w-12 h-12 mx-auto mb-4 text-gray-500" />
            <p className="text-gray-400">No assignments found</p>
          </div>
        ) : (
          assignments.map((assignment, index) => {
            const gradient = getGradientForStatus(assignment.status);
            const priority = getPriorityForStatus(assignment.status);
            const dueDate = new Date(assignment.dueDate);
            const formattedDate = format(dueDate, 'EEE d MMM yyyy');
            
            return (
              <div
                key={assignment.id}
                className="group relative overflow-hidden bg-[#1a1a1a] rounded-3xl p-6 hover:bg-[#202020] transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-[1.02]"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${gradient} opacity-5 rounded-full -mr-16 -mt-16 group-hover:opacity-10 transition-opacity`} />
                
                <div className="relative">
                  {/* Priority Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${gradient} bg-opacity-20 px-3 py-1 rounded-full`}>
                      {(assignment.status === 'urgent' || assignment.status === 'overdue') && <AlertCircle className="w-3 h-3" />}
                      <span className="text-xs">{priority} Priority</span>
                    </div>
                    <div className={`p-2 rounded-xl bg-gradient-to-br ${gradient} shadow-lg`}>
                      <FileText className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg mb-2 leading-snug">{assignment.title}</h3>
                  <div className={`inline-block text-sm bg-gradient-to-r ${gradient} bg-clip-text text-transparent mb-4`}>
                    {assignment.courseName || assignment.courseCode}
                  </div>
                  
                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Clock className="w-4 h-4" />
                      <span>Due: {formattedDate}</span>
                    </div>
                    <button className={`text-sm bg-gradient-to-r ${gradient} bg-clip-text text-transparent hover:opacity-80 transition-opacity`}>
                      View Details →
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
