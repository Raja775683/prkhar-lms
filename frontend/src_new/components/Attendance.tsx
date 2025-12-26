import { ArrowLeft, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Attendance() {
  const navigate = useNavigate();

  const subjects = [
    { name: 'Semiconductors and opto-electronics lab', present: 17, total: 20, percentage: 85, color: 'from-purple-500 to-pink-500' },
    { name: 'Digital Signal Processing', present: 22, total: 25, percentage: 88, color: 'from-blue-500 to-cyan-500' },
    { name: 'Computer Architecture', present: 19, total: 22, percentage: 86, color: 'from-green-500 to-emerald-500' },
    { name: 'Electronic Circuits', present: 20, total: 24, percentage: 83, color: 'from-orange-500 to-amber-500' },
    { name: 'Communication Systems', present: 18, total: 21, percentage: 86, color: 'from-pink-500 to-rose-500' },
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
            <div className="text-7xl mb-2">85%</div>
            <div className="text-lg opacity-90 mb-1">Total Attendance</div>
            <div className="text-sm opacity-75">96 out of 113 classes attended</div>
          </div>
        </div>

        {/* Subject-wise Attendance */}
        <div>
          <h2 className="text-xl mb-4">Subject Breakdown</h2>
          <div className="space-y-4">
            {subjects.map((subject, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden bg-[#1a1a1a] rounded-3xl p-5 hover:bg-[#202020] transition-all duration-300 shadow-lg hover:shadow-2xl"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${subject.color} opacity-5 rounded-full -mr-16 -mt-16 group-hover:opacity-10 transition-opacity`} />
                
                <div className="relative">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-sm flex-1 pr-4 leading-relaxed">{subject.name}</h3>
                    <div className="flex flex-col items-end">
                      <span className={`text-2xl bg-gradient-to-r ${subject.color} bg-clip-text text-transparent`}>
                        {subject.percentage}%
                      </span>
                      <span className="text-xs text-gray-500 mt-1">
                        {subject.present}/{subject.total}
                      </span>
                    </div>
                  </div>
                  
                  <div className="relative h-2 bg-[#0a0a0a] rounded-full overflow-hidden">
                    <div
                      className={`absolute inset-y-0 left-0 bg-gradient-to-r ${subject.color} rounded-full transition-all duration-1000 shadow-lg`}
                      style={{ width: `${subject.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}