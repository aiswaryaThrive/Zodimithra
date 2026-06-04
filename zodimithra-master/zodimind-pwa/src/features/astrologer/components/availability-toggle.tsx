// components/AvailabilityToggle.tsx
import React from 'react';

interface AvailabilityToggleProps {
  isAvailable: boolean;
  onToggle: (isAvailable: boolean) => void;
}

const AvailabilityToggle: React.FC<AvailabilityToggleProps> = ({
  isAvailable,
  onToggle
}) => {
  return (
    <div className="bg-white/20 rounded-xl shadow-sm p-6">
      <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900">Availability</h3>
        
        <div className="flex items-center space-x-3">
          <span className={`text-sm font-medium ${!isAvailable ? 'text-white' : 'text-gray-900'}`}>
            Offline
          </span>
          
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              className="sr-only peer"
              checked={isAvailable}
              onChange={(e) => onToggle(e.target.checked)}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
          </label>
          
          <span className={`text-sm font-medium ${isAvailable ? 'text-white' : 'text-gray-700'}`}>
            Online
          </span>
        </div>
      </div>
      
      <p className="text-gray-600 text-sm">
        Toggle your availability to accept new sessions and chat requests.
      </p>
    </div>
  );
};

export default AvailabilityToggle;