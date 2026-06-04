import { useParams } from 'react-router-dom';
import { useState, useMemo, useEffect } from 'react';
import ListenHeader from '../components/ListenHeader';
import SearchBar from '../components/SearchBar';
import FilterPills from '../components/FilterPills';
import AudioCard from '../components/AudioCard';
import { useGetListenItemsQuery } from '@/store/listen/api/listen-api';
import { MEDIA_URL } from '@/config/api';
import type { ListenAudioItem } from '@/types/listen/listen-types';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import { useNativeApp } from '@/context/NativeAppContext';

export default function CategoryPlaylistPage() {
   useEffect(() => { window.scrollTo(0, 0); }, []);
   const { categoryId } = useParams<{ categoryId: string }>();
   const { data: response, isLoading } = useGetListenItemsQuery(categoryId || "");
   const { statusBarHeight, isNativeApp } = useNativeApp();

   const [activeFilter, setActiveFilter] = useState('All');
   const [searchQuery, setSearchQuery] = useState("");

   const category = response?.category;
   const rawItems = response?.data || [];

   // Map backend items to AudioCard format
   const allItems: ListenAudioItem[] = useMemo(() => {
      return rawItems.map(item => ({
         id: item.id.toString(),
         title: item.title,
         language: item.language,
         category: item.subtitle || "",
         plays: item?.play_count,
         duration: item.duration,
         creatorName: item.author || "Unknown",
         creatorRole: item.type || "Artist",
         thumbnail: item.thumbnail ? `${MEDIA_URL}/${item.thumbnail}` : undefined,
         audio_file: item.audio_file ? `${MEDIA_URL}/${item.audio_file}` : undefined
      }));
   }, [rawItems]);

   // Filters based on unique "type" field from backend or generic ones if unavailable
   const filters = useMemo(() => {
      const types = Array.from(new Set(rawItems.map(i => i.type).filter((t): t is string => !!t)));
      return ['All', ...types];
   }, [rawItems]);

   const filteredItems = useMemo(() => {
      return allItems.filter(item => {
         const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
         const matchesFilter = activeFilter === 'All' || item.creatorRole === activeFilter;
         return matchesSearch && matchesFilter;
      });
   }, [allItems, searchQuery, activeFilter]);

   const popularItems = useMemo(() => {
      return rawItems
         .filter(i => i.is_popular)
         .map(item => allItems.find(ai => ai.id === item.id.toString())!)
         .filter((item): item is ListenAudioItem => {
            if (!item) return false;
            const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesFilter = activeFilter === 'All' || item.creatorRole === activeFilter;
            return matchesSearch && matchesFilter;
         });
   }, [rawItems, allItems, searchQuery, activeFilter]);

   if (isLoading) {
      return <GlobalLoader />;
   }

   return (
      <div style={{ paddingTop: statusBarHeight }}>
         <ListenHeader
            title={category?.name || "Playlist"}
            subtitle={category?.item_label || "Sacred sounds for your practice"}
         />
         <div className="flex flex-col pb-4">
            <SearchBar value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            <FilterPills filters={filters} activeFilter={activeFilter} onFilterClick={setActiveFilter} />
            <div className="px-5 flex flex-col gap-1">
               {filteredItems.length === 0 && (
                  <div className="text-center py-10 text-text-secondary">No items found in this section.</div>
               )}
               {filteredItems.map(item => <AudioCard key={item.id} item={item} />)}

               <div className="flex items-center justify-center my-4 gap-4 px-2">
                  <div className="h-[1px] flex-1 bg-[#A8A8A8]" />
                  <span className="text-[12px] font-semibold text-[#A8A8A8] tracking-wide ">Most Popular</span>
                  <div className="h-[1px] flex-1 bg-[#A8A8A8]" />
               </div>
               {popularItems.length > 0 ? (
                  <>
                     {popularItems.map(item => <AudioCard key={item.id} item={item} />)}
                  </>
               ) : <div className="text-center py-10 text-text-secondary">No items found in this section.</div>}
            </div>
         </div>
      </div>
   );
}
