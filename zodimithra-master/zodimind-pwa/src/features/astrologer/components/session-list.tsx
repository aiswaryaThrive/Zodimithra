import type { Session } from '@/types/home/astrologer';
import React from 'react';
import AnimatedWrapper from '@/components/common/AnimatedWrapper';

interface SessionsListProps {
  sessions: Session[];
}

const SessionsList: React.FC<SessionsListProps> = ({ sessions }) => {
  return (
    <div className="mt-6 z-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-gray-900 text-[20px] font-albert font-semibold">
          Upcoming Sessions
        </h2>
      </div>

      {sessions.length === 0 ? (
        <div className="text-center py-8 bg-white/20 rounded-xl shadow-sm">
          <div className="text-4xl mb-2">📅</div>
          <p className="text-gray-500">No upcoming sessions</p>
        </div>
      ) : (
        <div className="flex space-x-4 overflow-x-auto scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
          <AnimatedWrapper>
            {sessions?.map(session => (
              <div
                key={session.id}
                className="bg-white/20 border border-white/20 rounded-[20px] p-4 w-[220px] h-[200px] flex-shrink-0 flex flex-col items-center hover:bg-white/30 transition-colors"
              >
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center font-semibold text-purple-700 mb-3">
                  {session.clientInitials}
                </div>

                <h3 className="font-semibold text-gray-900 text-center">{session.clientName}</h3>
                <p className="text-sm text-gray-600 text-center">
                  {session.type} - {session.duration}
                </p>
                <p className="text-xs text-gray-500 text-center mt-1">
                  {session.date} - {session.time}
                </p>
              </div>
            ))}
          </AnimatedWrapper>
        </div>
      )}
    </div>
  );
};

export default SessionsList;
