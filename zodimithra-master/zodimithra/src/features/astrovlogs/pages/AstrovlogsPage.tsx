import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useGetAstrovlogsQuery } from '@/store/home/api/home-api';
import apiClient from '@/config/api';
import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';
import AppBar from '@/features/shared/components/AppBar';

// New Components
import HeroVlogCard from '../components/HeroVlogCard';
import EpisodeListItem from '../components/EpisodeListItem';
import VlogCategoryFilter from '../components/VlogCategoryFilter';
import StickyMiniPlayer from '../components/StickyMiniPlayer';
import { GlobalLoader } from '@/components/common/GlobalLoader';

interface ResumeState {
  time: number;
  shouldPlay: boolean;
}

export default function AstrovlogsPage() {
  const { t } = useTranslation();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const navigate = useNavigate();
  const { statusBarHeight, isNativeApp } = useNativeApp();

  // Search State
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Debounce search query
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  const { data: vlogs = [], isLoading } = useGetAstrovlogsQuery(
    debouncedSearch ? { search: debouncedSearch } : undefined
  );

  // References
  const embeddedVideoRef = useRef<HTMLVideoElement>(null);
  const overlayVideoRef = useRef<HTMLVideoElement>(null);
  const pendingAutoplayRef = useRef(false);

  // Layout State
  const [selected, setSelected] = useState<any>(null);
  const [category, setCategory] = useState('All');
  const [playerOpen, setPlayerOpen] = useState(false);
  const [resumeState, setResumeState] = useState<ResumeState>({ time: 0, shouldPlay: false });

  const closeSearch = () => {
    setIsSearching(false);
    setSearchQuery('');
  };

  // Playback State
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  /* initial selection */
  useEffect(() => {
    if (vlogs.length > 0 && !selected) {
      setSelected(vlogs[0]);
    }
  }, [vlogs, selected]);

  /* react to selected video changes after the DOM has updated the src prop */
  useEffect(() => {
    const vid = playerOpen ? overlayVideoRef.current : embeddedVideoRef.current;
    if (!vid || !selected) return;

    if (pendingAutoplayRef.current) {
      setPlaying(true);
      vid.play().catch(() => setPlaying(false));
    } else {
      vid.pause();
      setPlaying(false);
    }

    pendingAutoplayRef.current = false;
  }, [selected]);

  /* Helper functions */
  const pickVlog = useCallback((vlog: any, autoPlay = true) => {
    setPlayerOpen(false);
    pendingAutoplayRef.current = autoPlay;
    setResumeState({ time: 0, shouldPlay: autoPlay });
    setSelected(vlog);
    // Scroll to the Hero player at the top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const togglePlay = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    const vid = playerOpen ? overlayVideoRef.current : embeddedVideoRef.current;
    if (!vid) return;

    if (vid.paused) {
      vid.play().catch(() => { });
      setPlaying(true);
    } else {
      vid.pause();
      setPlaying(false);
    }
  }, [playerOpen]);

  const toggleMute = useCallback(() => {
    const vid = playerOpen ? overlayVideoRef.current : embeddedVideoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMuted(vid.muted);
  }, [playerOpen]);

  const toggleFullscreen = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();

    const activeRef = playerOpen ? overlayVideoRef : embeddedVideoRef;
    const activeVideo = activeRef.current;
    const nextResumeState = {
      time: activeVideo?.currentTime || 0,
      shouldPlay: activeVideo ? !activeVideo.paused : playing,
    };

    setResumeState(nextResumeState);
    setPlayerOpen((prev) => !prev);
  }, [playerOpen, playing]);

  const skipPrev = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    const idx = vlogs.findIndex((v: any) => v.id === selected?.id);
    if (idx > 0) pickVlog(vlogs[idx - 1], true);
  }, [vlogs, selected, pickVlog]);

  const skipNext = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    const idx = vlogs.findIndex((v: any) => v.id === selected?.id);
    if (idx < vlogs.length - 1) pickVlog(vlogs[idx + 1], true);
  }, [vlogs, selected, pickVlog]);

  const onEnded = useCallback(() => {
    if (selected?.id) {
      apiClient.post(`/astrovlogs/${selected.id}/view`).catch(console.error);
    }

    const idx = vlogs.findIndex((v: any) => v.id === selected?.id);
    // Auto-advance sequentially like YouTube autoplay
    if (idx < vlogs.length - 1) {
      pickVlog(vlogs[idx + 1], true);
    } else {
      setPlaying(false);
    }
  }, [vlogs, selected, pickVlog]);

  // Derived Values
  const categoriesList = useMemo(() => {
    const set = new Set(vlogs.flatMap((v: any) => (v.categories || []).map((c: any) => c.name)));
    return ['All', ...Array.from(set)];
  }, [vlogs]);

  const filteredVlogs = useMemo(() => {
    let result = vlogs;
    if (category !== 'All') {
      result = result.filter((v: any) => (v.categories || []).some((c: any) => c.name === category));
    }
    return result;
  }, [vlogs, category]);

  /* ── Loader ── */
  if (isLoading) return <GlobalLoader />;

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col pb-24 font-sans selection:bg-[#C49A4A]/20" style={{ paddingTop: isNativeApp ? statusBarHeight + 65 : 80 }}>

      {/* ── Header ── */}
      {!isSearching ? (
        <AppBar
          title="Astro Vlogs"
          showBackButton
          rightChildren={
            <button
              onClick={() => setIsSearching(true)}
              className="p-2 rounded-full bg-white/10 text-[#EBB863] hover:bg-white/20 transition-all active:scale-95"
            >
              <Search size={22} />
            </button>
          }
        />
      ) : (
        <header
          className="px-2 pt-4 pb-2 flex items-center justify-between fixed w-full top-0 z-50 bg-bg-primary"
          style={{ paddingTop: isNativeApp ? statusBarHeight : 20 }}
        >
          <div className="flex items-center w-full gap-2 px-2 animate-in fade-in slide-in-from-top-1 duration-200">
            <div className="flex-1 flex items-center bg-white rounded-full px-4 py-2 border border-black/5 shadow-sm">
              <Search size={18} className="text-[#8C6A4F] mr-2" />
              <input
                type="text"
                autoFocus
                placeholder="Search vlogs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none text-[15px] w-full text-[#3D1F0A] placeholder:text-[#8C6A4F]"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')}>
                  <X size={18} className="text-[#8C6A4F]" />
                </button>
              )}
            </div>
            <button
              onClick={closeSearch}
              className="text-[14px] font-semibold text-[#8C6A4F] pr-2 px-1"
            >
              Cancel
            </button>
          </div>
        </header>
      )}

      {/* ── Featured Video (Hero / Main Player) ── */}
      {(!playerOpen && !isSearching) && (
        <HeroVlogCard
          key={`embedded-${selected?.id || vlogs[0]?.id || 'astrovlog-player'}`}
          vlog={selected || vlogs[0]}
          isPlaying={playing}
          isFullscreen={false}
          isMuted={muted}
          initialTime={resumeState.time}
          shouldResumePlayback={resumeState.shouldPlay}
          videoRef={embeddedVideoRef}
          onTogglePlay={togglePlay}
          onToggleMute={toggleMute}
          onToggleFullscreen={toggleFullscreen}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={onEnded}
        />
      )}

      {/* ── Category Filtering ── */}
      <div className="mt-2">
        <VlogCategoryFilter
          categories={categoriesList}
          activeCategory={category}
          onSelect={setCategory}
        />
      </div>

      {/* ── Episode List Section ── */}
      <section className="mt-2 flex flex-col gap-2">
        <div className="px-4 pb-2 flex items-center justify-between">
          <h3 className="text-[18px] font-semibold text-[#2C1911] leading-[28px] font-sofia">
            {isSearching ? `Search Results (${filteredVlogs.length})` : 'Latest Episodes'}
          </h3>
          {!isSearching && (
            <button className="text-[12px] font-normal text-[#683F27] leading-[16px] font-poppins flex items-center gap-1">
              See all →
            </button>
          )}
        </div>

        {filteredVlogs.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-[#8B6A3E]/60 text-sm font-medium italic">No astrological vlogs found for this category.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {filteredVlogs.map((v: any) => (
              <EpisodeListItem
                key={v.id}
                vlog={v}
                isSelected={selected?.id === v.id}
                isPlaying={playing && selected?.id === v.id}
                onSelect={(item) => pickVlog(item)}
                onHeartToggle={(e) => { e.stopPropagation(); /* Handle heart logic */ }}
              />
            ))}
          </div>
        )}
      </section>

      {/* ── Sticky Mini Player (Bottom Control) ── */}
      {selected && !playerOpen && (
        <StickyMiniPlayer
          vlog={selected}
          isPlaying={playing}
          onTogglePlay={(e) => togglePlay(e)}
          onSkipNext={(e) => skipNext(e)}
          onSkipPrev={(e) => skipPrev(e)}
          onOpenPlayer={() => toggleFullscreen()}
        />
      )}

      {selected && playerOpen && (
        <div className="fixed inset-0 z-[250] bg-[#120C08]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(196,154,74,0.22),_transparent_35%),linear-gradient(180deg,_rgba(32,20,12,0.92),_rgba(8,5,3,1))]" />
          <div className="relative flex h-full w-full items-center justify-center p-0">
            <HeroVlogCard
              key={`overlay-${selected?.id || 'astrovlog-player'}`}
              vlog={selected}
              isPlaying={playing}
              isFullscreen
              isMuted={muted}
              initialTime={resumeState.time}
              shouldResumePlayback={resumeState.shouldPlay}
              videoRef={overlayVideoRef}
              onTogglePlay={togglePlay}
              onToggleMute={toggleMute}
              onToggleFullscreen={toggleFullscreen}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={onEnded}
            />
          </div>
        </div>
      )}
    </div>
  );
}
