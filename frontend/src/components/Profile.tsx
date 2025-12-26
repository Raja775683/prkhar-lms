import { ArrowLeft, Mail, Phone, MapPin, Calendar, BookOpen, Award, LogOut, Edit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../lib/api';
import { queryKeys } from '../lib/queryClient';
import { format, parseISO } from 'date-fns';

interface StudentProfile {
  id: number;
  studentId: string;
  admissionNo?: string;
  prn?: string;
  className?: string;
  division?: string;
  rollNo?: string;
  programme?: string;
  applicationNo?: string;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  dateOfBirth: string | null;
  address: string | null;
  phoneNumber: string | null;
  fullName: string;
}

const gradients = [
  'from-blue-500 to-cyan-500',
  'from-green-500 to-emerald-500',
  'from-purple-500 to-pink-500',
  'from-orange-500 to-amber-500',
  'from-cyan-500 to-blue-500',
  'from-yellow-500 to-orange-500',
];

export function Profile() {
  const navigate = useNavigate();

  const { data: profile, isLoading, error } = useQuery<StudentProfile>({
    queryKey: queryKeys.students.profile,
    queryFn: () => apiClient.get('/students/profile'),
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
              <h1 className="text-2xl">Profile</h1>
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
            <div className="flex-1">
              <h1 className="text-2xl">Profile</h1>
              <p className="text-sm text-red-400">Error loading profile</p>
            </div>
          </div>
        </div>
        <div className="px-6 pt-6">
          <div className="bg-red-500/10 border border-red-500/20 rounded-3xl p-6 text-center">
            <p className="text-red-400">Failed to load profile. Please try again.</p>
          </div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return null;
  }

  const profileInfo = [
    { icon: Mail, label: 'Email', value: profile.email || 'N/A', gradient: gradients[0] },
    { icon: Phone, label: 'Phone', value: profile.phoneNumber || 'N/A', gradient: gradients[1] },
    { icon: MapPin, label: 'Address', value: profile.address || 'N/A', gradient: gradients[2] },
    { 
      icon: Calendar, 
      label: 'Date of Birth', 
      value: profile.dateOfBirth ? format(parseISO(profile.dateOfBirth), 'd MMMM yyyy') : 'N/A', 
      gradient: gradients[3] 
    },
    { icon: BookOpen, label: 'Admission No.', value: profile.admissionNo || 'N/A', gradient: gradients[4] },
    { icon: Award, label: 'PRN', value: profile.prn || 'N/A', gradient: gradients[5] },
    { icon: BookOpen, label: 'Class', value: profile.className || 'N/A', gradient: gradients[0] },
    { icon: Award, label: 'Division', value: profile.division || 'N/A', gradient: gradients[1] },
    { icon: BookOpen, label: 'Roll No.', value: profile.rollNo || profile.studentId || 'N/A', gradient: gradients[2] },
    { icon: Award, label: 'Programme', value: profile.programme || 'N/A', gradient: gradients[3] },
    { icon: BookOpen, label: 'Application No.', value: profile.applicationNo || 'N/A', gradient: gradients[4] },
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
            <h2 className="text-3xl mb-2">{profile.fullName || `${profile.firstName} ${profile.lastName}`}</h2>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-2">
              <span className="text-sm">Roll No: {profile.rollNo || profile.studentId}</span>
            </div>
            {profile.className && (
              <div className="text-sm opacity-90">{profile.className}</div>
            )}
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
