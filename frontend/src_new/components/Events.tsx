import { ArrowLeft, MapPin, Clock, Calendar as CalendarIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Events() {
  const navigate = useNavigate();

  const events = [
    {
      id: 1,
      title: 'Technical Symposium 2025',
      date: 'Sat, 4 January 2025',
      time: '9:00 AM - 5:00 PM',
      location: 'Main Auditorium',
      type: 'Conference',
      gradient: 'from-purple-500 to-pink-500',
      day: '4',
      month: 'JAN',
    },
    {
      id: 2,
      title: 'Final Year Project Presentation',
      date: 'Mon, 13 January 2025',
      time: '10:00 AM - 4:00 PM',
      location: 'ECE Department',
      type: 'Academic',
      gradient: 'from-blue-500 to-cyan-500',
      day: '13',
      month: 'JAN',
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
            <h1 className="text-2xl">Upcoming Events</h1>
            <p className="text-sm text-gray-400">{events.length} events scheduled</p>
          </div>
        </div>
      </div>

      <div className="px-6 pt-6 space-y-4">
        {events.map((event, index) => (
          <div
            key={event.id}
            className="group relative overflow-hidden bg-[#1a1a1a] rounded-3xl p-6 hover:bg-[#202020] transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-[1.02]"
          >
            <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${event.gradient} opacity-5 rounded-full -mr-20 -mt-20 group-hover:opacity-10 transition-opacity`} />
            
            <div className="relative flex gap-4">
              {/* Date Card */}
              <div className={`flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br ${event.gradient} shadow-lg flex flex-col items-center justify-center`}>
                <div className="text-2xl">{event.day}</div>
                <div className="text-xs opacity-90">{event.month}</div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${event.gradient} bg-opacity-20 px-3 py-1 rounded-full mb-3`}>
                  <span className="text-xs">{event.type}</span>
                </div>
                
                <h3 className="text-lg mb-3 leading-snug">{event.title}</h3>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <CalendarIcon className="w-4 h-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="mt-4 pt-4 border-t border-white/5">
              <button className={`w-full py-3 rounded-2xl bg-gradient-to-r ${event.gradient} text-white hover:opacity-90 transition-opacity`}>
                Register Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}