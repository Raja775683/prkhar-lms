import { ArrowLeft, MapPin, Clock, Calendar as CalendarIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../lib/api';
import { queryKeys } from '../lib/queryClient';
import { format, parseISO } from 'date-fns';

interface Event {
  id: number;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  location: string;
  type: string;
  courseCode?: string;
  courseName?: string;
}

const gradients = [
  'from-purple-500 to-pink-500',
  'from-blue-500 to-cyan-500',
  'from-green-500 to-emerald-500',
  'from-orange-500 to-amber-500',
];

function getGradientForType(type: string, index: number): string {
  return gradients[index % gradients.length];
}

export function Events() {
  const navigate = useNavigate();

  const { data: events = [], isLoading, error } = useQuery<Event[]>({
    queryKey: queryKeys.events.upcoming,
    queryFn: () => apiClient.get('/events/upcoming'),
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
              <h1 className="text-2xl">Upcoming Events</h1>
              <p className="text-sm text-gray-400">Loading...</p>
            </div>
          </div>
        </div>
        <div className="px-6 pt-6 space-y-4">
          {[1, 2].map((i) => (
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
            <div>
              <h1 className="text-2xl">Upcoming Events</h1>
              <p className="text-sm text-red-400">Error loading events</p>
            </div>
          </div>
        </div>
        <div className="px-6 pt-6">
          <div className="bg-red-500/10 border border-red-500/20 rounded-3xl p-6 text-center">
            <p className="text-red-400">Failed to load events. Please try again.</p>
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
          <div>
            <h1 className="text-2xl">Upcoming Events</h1>
            <p className="text-sm text-gray-400">{events.length} events scheduled</p>
          </div>
        </div>
      </div>

      <div className="px-6 pt-6 space-y-4">
        {events.length === 0 ? (
          <div className="bg-[#1a1a1a] rounded-3xl p-8 text-center">
            <CalendarIcon className="w-12 h-12 mx-auto mb-4 text-gray-500" />
            <p className="text-gray-400">No upcoming events</p>
          </div>
        ) : (
          events.map((event, index) => {
            const gradient = getGradientForType(event.type, index);
            const startDate = parseISO(event.startTime);
            const endDate = parseISO(event.endTime);
            const day = format(startDate, 'd');
            const month = format(startDate, 'MMM').toUpperCase();
            const dateStr = format(startDate, 'EEE, d MMMM yyyy');
            const timeStr = `${format(startDate, 'h:mm a')} - ${format(endDate, 'h:mm a')}`;

            return (
              <div
                key={event.id}
                className="group relative overflow-hidden bg-[#1a1a1a] rounded-3xl p-6 hover:bg-[#202020] transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-[1.02]"
              >
                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${gradient} opacity-5 rounded-full -mr-20 -mt-20 group-hover:opacity-10 transition-opacity`} />
                
                <div className="relative flex gap-4">
                  {/* Date Card */}
                  <div className={`flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br ${gradient} shadow-lg flex flex-col items-center justify-center`}>
                    <div className="text-2xl">{day}</div>
                    <div className="text-xs opacity-90">{month}</div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${gradient} bg-opacity-20 px-3 py-1 rounded-full mb-3`}>
                      <span className="text-xs">{event.type}</span>
                    </div>
                    
                    <h3 className="text-lg mb-3 leading-snug">{event.title}</h3>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <CalendarIcon className="w-4 h-4" />
                        <span>{dateStr}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Clock className="w-4 h-4" />
                        <span>{timeStr}</span>
                      </div>
                      {event.location && (
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                          <MapPin className="w-4 h-4" />
                          <span>{event.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="mt-4 pt-4 border-t border-white/5">
                  <button className={`w-full py-3 rounded-2xl bg-gradient-to-r ${gradient} text-white hover:opacity-90 transition-opacity`}>
                    Register Now
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
