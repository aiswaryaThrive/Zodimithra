import { useState } from 'react';
import { Plus, Search } from 'lucide-react';

import { SessionCard, type Session } from './SessionCard';
import { CreateSession } from './CreateSession';
import { TabBar } from '../components/TabBar';
import { useGetSessionQuery } from '@/store/astrologers/astrologers-api';

// Define the API response structure
interface ApiSession {
  id: number;
  title: string;
  thumbnail: string | null;
  description: string;
  type: string;
  price: string;
  scheduled_at: string;
  duration: number;
  created_by: number;
  zoom_meeting_id: string | null;
  zoom_join_url: string | null;
  zoom_start_url: string | null;
  room_name: string;
  password: string;
  is_paid: number;
  created_at: string;
  updated_at: string;
}

export function ManageSessions() {
  const [activeTab, setActiveTab] = useState(0);
  const [showCreateSession, setShowCreateSession] = useState(false);

  const { data, isLoading, error, refetch } = useGetSessionQuery({});

  const transformSessionData = (session: ApiSession): Session => {
    const scheduledDate = new Date(session.scheduled_at);
    const formattedDate = scheduledDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    const startTime = scheduledDate.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    // Calculate end time based on duration (in hours)
    const endTime = new Date(scheduledDate);
    endTime.setHours(endTime.getHours() + session.duration);
    const formattedEndTime = endTime.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    // Map API type to Session mode
    let mode: Session['mode'];
    if (session.type === 'yoga' || session.type === 'zumba' || session.type === 'wellness' || session.type === 'webinar') {
      mode = session.type;
    } else {
      // Default to yoga for unknown types
      mode = 'yoga';
    }

    // Determine if session is in the past
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time for comparison
    scheduledDate.setHours(0, 0, 0, 0); // Reset time for comparison
    const status: Session['status'] = scheduledDate < today ? 'Completed' : 'Scheduled';

    return {
      id: session.id.toString(),
      title: session.title,
      description: session.description,
      date: formattedDate,
      time: `${startTime} - ${formattedEndTime}`,
      mode: mode,
      status: status,
      participants: 0, // API doesn't provide participant count
    };
  };

  // Get all sessions and filter them
  // Try different ways to access the data
  let apiSessions = [];

  if (data) {
    if (Array.isArray(data)) {
      apiSessions = data;
    } else if (data.data && Array.isArray(data.data)) {
      apiSessions = data.data;
    }
  }

  const allSessions = apiSessions.map(transformSessionData);

  // Filter sessions based on date
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Reset time part for date comparison

  const upcomingSessions = allSessions.filter((session: Session) => {
    const sessionDate = new Date(session.date);
    sessionDate.setHours(0, 0, 0, 0); // Reset time part for date comparison
    return sessionDate >= today;
  });

  const pastSessions = allSessions.filter((session: Session) => {
    const sessionDate = new Date(session.date);
    sessionDate.setHours(0, 0, 0, 0); // Reset time part for date comparison
    return sessionDate < today;
  });

  const currentSessions = activeTab === 0 ? upcomingSessions : pastSessions;

  if (showCreateSession) {
    return <CreateSession refetch={refetch} />;
  }

  if (isLoading) {
    return (
      <div className="h-screen overflow-y-auto pb-30">
        <div className="text-white pt-6 pb-4">
          <div className="text-2xl mb-4">Wellness Hub</div>
          <div className="text-center py-12 text-gray-500">
            <p>Loading sessions...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen overflow-y-auto pb-30">
        <div className="text-white pt-6 pb-4">
          <div className="text-2xl mb-4">Wellness Hub</div>
          <div className="text-center py-12 text-red-500">
            <p>Error loading sessions. Please try again later.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-y-auto pb-30">
      {/* Header */}
      <div className=" text-white  pt-6 pb-4 ">
        <div className="text-2xl mb-4">Wellness Hub</div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-300" />
          <input
            type="text"
            placeholder="Search sessions..."
            className="w-full pl-11 pr-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl text-white placeholder:text-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
        </div>
      </div>

      {/* Tabs */}
      <TabBar
        tabs={['Coming Sessions', 'Past Sessions']}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Session List */}
      <div className=" py-4">
        {currentSessions.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>No sessions found</p>
          </div>
        ) : (
          currentSessions.map((session: Session) => (
            <SessionCard
              key={session.id}
              session={session}
            />
          ))
        )}
      </div>

      {/* FAB - Create Session Button */}
      <div
        onClick={() => setShowCreateSession(true)}
        className="fixed bottom-26 right-6 w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center"
      >
        <Plus className="w-6 h-6" />
      </div>
    </div>
  );
}