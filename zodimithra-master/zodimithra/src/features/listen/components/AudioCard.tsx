import { Play, Pause, } from 'lucide-react';
import clock from '@/assets/listen/clock.png';
import user from '@/assets/listen/user.png';
import rectangle from '@/assets/listen/rectangle.png';
import type { ListenAudioItem } from '@/types/listen/listen-types';
import { useState, useRef, useEffect } from 'react';
import { formatDuration, formatPlays } from '@/utils/common-utils';
import { useIncrementPlayCountMutation } from '@/store/listen/api/listen-api';


interface AudioCardProps {
  item: ListenAudioItem;
}



export default function AudioCard({ item }: AudioCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [localPlays, setLocalPlays] = useState<number>(item.plays);
  const [remainingTime, setRemainingTime] = useState<number | null>(item.duration);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [incrementPlayCount] = useIncrementPlayCountMutation();

  const handleTogglePlay = async () => {
    if (!item.audio_file) {
      console.warn("No audio file available for this item");
      return;
    }

    if (!audioRef.current) {
      audioRef.current = new Audio(item.audio_file);
      audioRef.current.onended = () => {
        setIsPlaying(false);
        setRemainingTime(item.duration);
        // Increment play count locally and in DB when audio finishes
        setLocalPlays(prev => prev + 1);
        incrementPlayCount(item.id);
      };
      audioRef.current.ontimeupdate = () => {
        if (audioRef.current && item.duration) {
          const timeLeft = Math.max(0, item.duration - Math.floor(audioRef.current.currentTime));
          setRemainingTime(timeLeft);
        }
      };
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Audio playback failed:", error);
      }
    }
  };

  useEffect(() => {
    // Reset remaining time if item changes
    setRemainingTime(item.duration);
    setLocalPlays(item.plays);

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [item.id, item.duration, item.plays]);

  return (
    <div className="bg-[#FCF9F7] rounded-[24px] overflow-hidden shadow-[0_2px_10px_rgba(187,138,105,0.04)] w-full mb-3">
      {/* Top Part */}
      <div className="p-4 flex gap-4">
        {/* Image Placeholder */}
        <img src={rectangle} alt="rectangle" className='w-[74px] h-[62px] rounded-[12px] bg-[#EBE7E1] flex items-center justify-center shrink-0' />

        {/* Info */}
        <div className="flex flex-col flex-1 pt-1">
          <p className="text-[18px] font-semibold text-[#2A231F] leading-tight mb-1">{item.title}</p>
          <p className="text-[14px] text-[#7E7169] mb-2">{item.language} • {item.category}</p>

          <div className="flex items-center gap-4 text-[#8C7A6B] text-[14px] font-medium">
            <div className="flex items-center gap-1.5 text-[#8C7A6B]">
              <img src={user} alt="user" className='w-[18px] h-[18px]' />
              <span>{formatPlays(localPlays)} Plays</span>
            </div>
            <div className="flex items-center gap-1.5">
              <img src={clock} alt="clock" className='w-[18px] h-[18px]' />
              <span>{formatDuration(remainingTime!)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-[1px] w-full bg-primary/30" />

      {/* Bottom Part */}
      <div className="p-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-[38px] h-[38px] rounded-full bg-[#DCC6A0] shrink-0" />
          <div className="flex flex-col">
            <span className="text-[14px] font-bold text-[#A58A6C] leading-tight mb-0.5">{item.creatorName}</span>
            {/* <span className="text-[0.7rem] text-[#D0C5BD] font-medium">{item.creatorRole}</span> */}
          </div>
        </div>

        <button
          onClick={handleTogglePlay}
          className="w-[42px] h-[42px] rounded-full bg-[#84644D] flex items-center justify-center shrink-0 hover:bg-[#6A4C3A] transition-colors"
        >
          {isPlaying ? (
            <Pause size={18} fill="white" className="text-white" />
          ) : (
            <Play size={18} fill="white" className="text-white ml-0.5" />
          )}
        </button>
      </div>
    </div>
  );
}
