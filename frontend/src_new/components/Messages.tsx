import { ArrowLeft, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Messages() {
  const navigate = useNavigate();

  const conversations = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      role: 'Professor - DSP',
      lastMessage: 'The lab report deadline has been extended to...',
      time: '2h ago',
      unread: 2,
      avatar: '👨‍🏫',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      name: 'Class Group - ECE 4A',
      role: '24 members',
      lastMessage: 'Sarah: Has anyone completed the assignment?',
      time: '5h ago',
      unread: 0,
      avatar: '👥',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      id: 3,
      name: 'Dr. Priya Sharma',
      role: 'HOD - Electronics',
      lastMessage: 'Please submit your project proposal by...',
      time: '1d ago',
      unread: 1,
      avatar: '👩‍🏫',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      id: 4,
      name: 'Library Services',
      role: 'College Library',
      lastMessage: 'Your book "Digital Communication" is due...',
      time: '2d ago',
      unread: 0,
      avatar: '📚',
      gradient: 'from-orange-500 to-amber-500',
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
          <div>
            <h1 className="text-2xl">Messages</h1>
            <p className="text-sm text-gray-400">
              {conversations.filter(c => c.unread > 0).length} unread
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 pt-6 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search messages..."
            className="w-full bg-[#1a1a1a] border border-white/5 rounded-3xl py-4 pl-14 pr-6 outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
          />
        </div>

        {/* Conversations */}
        <div className="space-y-3">
          {conversations.map((conversation, index) => (
            <button
              key={conversation.id}
              className="group w-full bg-[#1a1a1a] rounded-3xl p-5 hover:bg-[#202020] transition-all duration-300 text-left shadow-lg hover:shadow-2xl hover:scale-[1.02]"
            >
              <div className="flex gap-4">
                {/* Avatar */}
                <div className={`relative flex-shrink-0 w-14 h-14 bg-gradient-to-br ${conversation.gradient} rounded-2xl flex items-center justify-center text-2xl shadow-lg`}>
                  {conversation.avatar}
                  {conversation.unread > 0 && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-xs text-white shadow-lg">
                      {conversation.unread}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="truncate pr-2">{conversation.name}</h3>
                    <span className="text-xs text-gray-400 flex-shrink-0">{conversation.time}</span>
                  </div>
                  <div className="text-sm text-gray-400 mb-2">{conversation.role}</div>
                  <div className={`text-sm truncate ${conversation.unread > 0 ? 'text-white' : 'text-gray-500'}`}>
                    {conversation.lastMessage}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}