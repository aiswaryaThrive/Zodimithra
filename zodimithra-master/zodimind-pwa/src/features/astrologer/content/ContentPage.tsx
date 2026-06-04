import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { CreateContent } from './CreateContent';
import { TabBar } from '../components/TabBar';
import { ContentCard, type Content } from './ContentCard';
import { AppBar } from '@/features/common/components/app-bar';
import { useDeleteContentMutation, useGetAstrologerContentQuery } from '@/store/astrologers/astrologers-api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export function ContentPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [showCreateContent, setShowCreateContent] = useState(false);
  const { data, refetch } = useGetAstrologerContentQuery();
  const [deleteContent] = useDeleteContentMutation();
  const navigate = useNavigate();
  const allContent = data?.contents?.data;

  const filteredContent = allContent?.filter((content: Content) => {
    if (activeTab === 0) return true;
    if (activeTab === 1) return content.status === 'published';
    if (activeTab === 2) return content.status === 'draft';
    return true;
  });

  const handleDelete = async (contentId: string) => {
    try {
      await deleteContent(contentId).unwrap();
      refetch();
      toast.success('Content deleted successfully');
    } catch (error) {
      console.error('Error deleting content:', error);
      toast.error('Failed to delete content');
    }
  };

  const handleEdit = (contentId: string) => {
    navigate(`/edit-content/${contentId}`);
  };

  if (showCreateContent) {
    return <CreateContent />;
  }

  return (
    <div className="h-screen overflow-y-scroll pb-32">
      {/* Header */}
      <div className=" text-white pb-4 rounded-b-3xl ">
        <AppBar title='Content Hub' />

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-300" />
          <input
            type="text"
            placeholder="Search content..."
            className="w-full pl-11 pr-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl text-white placeholder:text-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
        </div>
      </div>

      {/* Tabs */}
      <TabBar
        tabs={['All', 'Published', 'Drafts']}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Content List */}
      <div className=" py-4">
        {filteredContent?.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>No content found</p>
          </div>
        ) : (
          filteredContent?.map((content: Content) => (
            <ContentCard
              key={content.id}
              content={content}
              onEdit={() => handleEdit(content.id)}
              onDelete={() => handleDelete(content?.id)}
            />
          ))
        )}
      </div>

      {/* FAB - Create Content Button */}
      <div
        onClick={() => setShowCreateContent(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center"
      >
        <Plus className="w-6 h-6" />
      </div>
    </div>
  );
}