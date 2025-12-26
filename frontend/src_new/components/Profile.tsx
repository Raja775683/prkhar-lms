import { ArrowLeft, Mail, Phone, MapPin, Calendar, BookOpen, Award, LogOut, Edit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Profile() {
  const navigate = useNavigate();

  const profileInfo = [
    { icon: Mail, label: 'Email', value: 'student@college.edu', gradient: 'from-blue-500 to-cyan-500' },
    { icon: Phone, label: 'Phone', value: '+1 234 567 8900', gradient: 'from-green-500 to-emerald-500' },
    { icon: MapPin, label: 'Address', value: 'College Campus, Room 204', gradient: 'from-purple-500 to-pink-500' },
    { icon: Calendar, label: 'Date of Birth', value: '15 March 2003', gradient: 'from-orange-500 to-amber-500' },
    { icon: BookOpen, label: 'Department', value: 'Electronics & Communication', gradient: 'from-cyan-500 to-blue-500' },
    { icon: Award, label: 'CGPA', value: '8.5 / 10.0', gradient: 'from-yellow-500 to-orange-500' },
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
            <h1 className="text-2xl">Profile</h1>
            <p className="text-sm text-gray-400">Manage your information</p>
          </div>
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <Edit className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="px-6 pt-6 space-y-6">
        {/* Profile Header Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500 p-8 shadow-2xl shadow-purple-500/30">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16" />
          
          <div className="relative text-center">
            <div className="w-28 h-28 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
              <span className="text-6xl">👨‍🎓</span>
            </div>
            <h2 className="text-3xl mb-2">Student Name</h2>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-2">
              <span className="text-sm">Roll No: ECE2021001</span>
            </div>
            <div className="text-sm opacity-90">4th Year - Semester 8</div>
          </div>
        </div>

        {/* Profile Information */}
        <div>
          <h2 className="text-xl mb-4">Personal Information</h2>
          <div className="space-y-3">
            {profileInfo.map((info, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden bg-[#1a1a1a] rounded-3xl p-5 hover:bg-[#202020] transition-all duration-300 shadow-lg hover:shadow-2xl"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${info.gradient} opacity-5 rounded-full -mr-16 -mt-16 group-hover:opacity-10 transition-opacity`} />
                
                <div className="relative flex items-center gap-4">
                  <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br ${info.gradient} rounded-2xl flex items-center justify-center shadow-lg`}>
                    <info.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-gray-400 mb-1">{info.label}</div>
                    <div className="truncate">{info.value}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Logout Button */}
        <button className="w-full bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded-3xl py-4 flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-2xl">
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}