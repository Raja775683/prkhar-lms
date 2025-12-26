import { ArrowLeft, Clock, FileText, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Assignments() {
  const navigate = useNavigate();

  const assignments = [
    {
      id: 1,
      title: 'Digital Signal Processing Lab Report',
      subject: 'DSP Lab',
      dueDate: 'Due: 28 Dec 2024',
      status: 'urgent',
      priority: 'High',
      gradient: 'from-red-500 to-orange-500',
    },
    {
      id: 2,
      title: 'Microprocessor Architecture Design',
      subject: 'Computer Architecture',
      dueDate: 'Due: 30 Dec 2024',
      status: 'pending',
      priority: 'Medium',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      id: 3,
      title: 'Circuit Analysis Problem Set',
      subject: 'Electronic Circuits',
      dueDate: 'Due: 5 Jan 2025',
      status: 'pending',
      priority: 'Low',
      gradient: 'from-green-500 to-emerald-500',
    },
  ];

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
        {assignments.map((assignment, index) => (
          <div
            key={assignment.id}
            className="group relative overflow-hidden bg-[#1a1a1a] rounded-3xl p-6 hover:bg-[#202020] transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-[1.02]"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${assignment.gradient} opacity-5 rounded-full -mr-16 -mt-16 group-hover:opacity-10 transition-opacity`} />
            
            <div className="relative">
              {/* Priority Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${assignment.gradient} bg-opacity-20 px-3 py-1 rounded-full`}>
                  {assignment.status === 'urgent' && <AlertCircle className="w-3 h-3" />}
                  <span className="text-xs">{assignment.priority} Priority</span>
                </div>
                <div className={`p-2 rounded-xl bg-gradient-to-br ${assignment.gradient} shadow-lg`}>
                  <FileText className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-lg mb-2 leading-snug">{assignment.title}</h3>
              <div className={`inline-block text-sm bg-gradient-to-r ${assignment.gradient} bg-clip-text text-transparent mb-4`}>
                {assignment.subject}
              </div>
              
              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Clock className="w-4 h-4" />
                  <span>{assignment.dueDate}</span>
                </div>
                <button className={`text-sm bg-gradient-to-r ${assignment.gradient} bg-clip-text text-transparent hover:opacity-80 transition-opacity`}>
                  View Details →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}