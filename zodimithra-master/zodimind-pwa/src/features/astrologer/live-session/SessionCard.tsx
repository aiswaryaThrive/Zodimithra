import { Video, Calendar, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export interface Session {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  mode: 'yoga' | 'zumba' | 'wellness' | 'webinar'; // Updated to support all allowed types
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  participants: number;
}

interface SessionCardProps {
  session: Session;
}

export function SessionCard({ session }: SessionCardProps) {
  const navigate = useNavigate();
  
  const modeIcons = {
    'yoga': Video,
    'zumba': Video,
    'wellness': Video,
    'webinar': Video,
  };

  const modeColors = {
    'yoga': 'bg-blue-100 text-blue-700',
    'zumba': 'bg-red-100 text-red-700',
    'wellness': 'bg-green-100 text-green-700',
    'webinar': 'bg-purple-100 text-purple-700',
  };

  const statusColors = {
    Scheduled: 'bg-indigo-100 text-indigo-700',
    Completed: 'bg-green-100 text-green-700',
    Cancelled: 'bg-red-100 text-red-700',
  };

  const ModeIcon = modeIcons[session.mode];

  const handleEditClick = () => {
    navigate(`/edit-session/${session.id}`);
  };

  // Check if session is in the past
  const isPastSession = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time for comparison
    const sessionDate = new Date(session.date);
    sessionDate.setHours(0, 0, 0, 0); // Reset time for comparison
    return sessionDate < today;
  };

  return (
    <div className="bg-white/20 rounded-2xl p-5 shadow-md hover:shadow-lg transition-all border border-indigo-100/50 mb-3">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-gray-900 flex-1">{session.title}</h3>
        <span className={`px-3 py-1 rounded-full text-xs ${statusColors[session.status]}`}>
          {session.status}
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{session.description}</p>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-gray-700 text-sm">
          <Calendar className="w-4 h-4 text-indigo-600" />
          <span>{session.date}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-700 text-sm">
          <Clock className="w-4 h-4 text-indigo-600" />
          <span>{session.time}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs ${modeColors[session.mode]}`}>
          <ModeIcon className="w-3.5 h-3.5" />
          <span className="capitalize">{session.mode}</span>
        </div>
        
        <div className="text-gray-600 text-sm">
          {session.participants} {session.participants === 1 ? 'participant' : 'participants'}
        </div>
      </div>

      {session.status === 'Scheduled' && !isPastSession() && (
        <div
          onClick={handleEditClick}
          className="w-full mt-4 px-4 py-2.5 bg-indigo-50 text-indigo-600 rounded-xl text-center hover:bg-indigo-100 transition-all text-sm cursor-pointer"
        >
          Edit Session
        </div>
      )}
    </div>
  );
}
