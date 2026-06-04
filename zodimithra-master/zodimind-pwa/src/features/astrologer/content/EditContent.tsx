import { useRef, useState, useEffect } from 'react';
import { Video, FileText, Upload, Image } from 'lucide-react';
import { AppBar } from '@/features/common/components/app-bar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { useUpdateContentMutation } from '@/store/astrologers/astrologers-api';
import { useGetContentByIdQuery } from '@/store/contents/content-api';
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setContentStats } from '@/store/auth/slice/auth-slice';

export function EditContent() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Fetch content data by ID
  const { data: contentData, isLoading: isContentLoading, error: contentError } = useGetContentByIdQuery(id || '', {
    skip: !id
  });

  const [contentType, setContentType] = useState<'video' | 'article' | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const [isPaid, setIsPaid] = useState(false);
  const [price, setPrice] = useState('');
  const [status, setStatus] = useState<'draft' | 'published'>('draft');

  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [articleFile, setArticleFile] = useState<File | null>(null);
  const [existingThumbnail, setExistingThumbnail] = useState<string | null>(null);
  const [existingVideoUrl, setExistingVideoUrl] = useState<string | null>(null);
  const [existingArticleUrl, setExistingArticleUrl] = useState<string | null>(null);

  const videoInputRef = useRef<HTMLInputElement>(null);
  const thumbnailInputRef = useRef<HTMLInputElement>(null);
  const articleFileInputRef = useRef<HTMLInputElement>(null);

  const [updateContent] = useUpdateContentMutation();

  // Load existing content data when it's fetched
  useEffect(() => {
    if (contentData && !isContentLoading) {
      setContentType(contentData.type);
      setTitle(contentData.title);
      setDescription(contentData.description);
      setStatus(contentData.status);
      setIsPaid(contentData.is_paid);
      setPrice(contentData.price);
      setExistingThumbnail(contentData.thumbnail_url);
      setExistingVideoUrl(contentData.file_url || null);
      setExistingArticleUrl(contentData.file_full_url || null);
    }
  }, [contentData, isContentLoading]);

  const handleSubmit = async () => {
    if (!id) {
      toast.error('Content ID is missing');
      return;
    }

    const formData = new FormData();
    formData.append("type", contentType as string);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("status", status);
    formData.append("is_paid", isPaid ? "1" : "0");
    formData.append("price", isPaid ? price : "0");

    if (thumbnail) {
      formData.append("thumbnail", thumbnail);
    }

    if (videoFile && contentType === "video") {
      formData.append("file", videoFile);
    }

    if (articleFile && contentType === "article") {
      formData.append("file", articleFile);
    }

    try {
      const res = await updateContent({ id, data: formData }).unwrap();
      console.log(res);

      if (res && typeof res === 'object' && 'user_stats' in res) {
        const userStats = (res as { user_stats?: { published_count?: number; drafted_count?: number } }).user_stats;
        if (userStats && typeof userStats === 'object') {
          dispatch(
            setContentStats({
              published_count: userStats.published_count || 0,
              drafted_count: userStats.drafted_count || 0,
            })
          );
        }
      }

      toast.success("Successfully updated content!");
      navigate('/contents');
    } catch (error) {
      console.log("Error:", error);
      toast.error("Failed to update content");
    }
  };

  // Show loading state
  if (isContentLoading) {
    return (
      <div className="h-screen overflow-y-auto">
        <AppBar title="Edit Content" />
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500 mb-4"></div>
            <p className="text-gray-600">Loading content...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error state
  if (contentError) {
    return (
      <div className="h-screen overflow-y-auto">
        <AppBar title="Edit Content" />
        <div className="flex items-center justify-center h-full">
          <div className="text-center p-6">
            <div className="text-red-500 text-5xl mb-4">⚠️</div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Error Loading Content</h2>
            <p className="text-gray-600 mb-6">Failed to load content. Please try again.</p>
            <div
              onClick={() => navigate('/contents')}
              className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Back to Content Hub
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ───────────────────────────────────────────────
  // STEP 1: Choose Content Type (if not already set)
  // ───────────────────────────────────────────────
  if (!contentType) {
    return (
      <div className="h-screen overflow-y-auto">
        <AppBar title="Edit Content" />

        <div className="py-8">
          <p className="text-white mb-6">Choose content type:</p>

          <div className="space-y-4">
            {/* Video Card */}
            <div
              onClick={() => setContentType('video')}
              className="w-full p-3 bg-white/20 rounded-2xl shadow-md hover:shadow-lg transition-all border-2 border-transparent hover:border-indigo-300 flex items-center gap-4 cursor-pointer"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Video className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-gray-900 mb-1">Video Content</h3>
                <p className="text-gray-600 text-sm">Edit video content</p>
              </div>
            </div>

            {/* Article Card */}
            <div
              onClick={() => setContentType('article')}
              className="w-full p-3 bg-white/20 rounded-2xl shadow-md hover:shadow-lg transition-all border-2 border-transparent hover:border-indigo-300 flex items-center gap-4 cursor-pointer"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center">
                <FileText className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-gray-900 mb-1">Article Content</h3>
                <p className="text-gray-600 text-sm">Edit article content</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ───────────────────────────────────────────────
  // STEP 2: FULL FORM UI
  // ───────────────────────────────────────────────
  return (
    <div className="h-screen overflow-y-auto pb-28">
      <AppBar title={contentType === 'video' ? 'Edit Video' : 'Edit Article'} />

      <div className="py-6 space-y-4">

        {/* ─────────────────── Existing Video Preview ─────────────────── */}
        {contentType === 'video' && existingVideoUrl && !videoFile && (
          <div className="bg-white/20 rounded-2xl p-6 shadow-md">
            <label className="block text-gray-700 mb-3">Current Video</label>
            <div className="w-full aspect-video bg-black rounded-xl overflow-hidden">
              <video
                src={existingVideoUrl}
                controls
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        )}

        {/* ─────────────────── Video Upload ─────────────────── */}
        {contentType === 'video' && (
          <div className="bg-white/20 rounded-2xl p-6 shadow-md">
            <label className="block text-gray-700 mb-3">
              {videoFile ? 'Replace Video' : 'Upload New Video'}
            </label>

            {/* Hidden input */}
            <input
              type="file"
              accept="video/*"
              ref={videoInputRef}
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) setVideoFile(e.target.files[0]);
              }}
            />

            <div
              onClick={() => videoInputRef.current?.click()}
              className="w-full p-8 border-2 border-dashed border-indigo-300 rounded-xl hover:bg-indigo-50 transition-all flex flex-col items-center gap-3 cursor-pointer"
            >
              <Upload className="w-8 h-8 text-indigo-600" />
              <p className="text-gray-900">
                {videoFile ? videoFile.name : 'Click to upload video'}
              </p>
              <p className="text-gray-500 text-sm">MP4, MOV, AVI up to 500MB</p>
            </div>
          </div>
        )}

        {/* ─────────────────── Existing Thumbnail Preview ─────────────────── */}
        {existingThumbnail && !thumbnail && (
          <div className="bg-white/20 rounded-2xl p-6 shadow-md">
            <label className="block text-gray-700 mb-3">Current Thumbnail</label>
            <div className="w-full aspect-video bg-gray-200 rounded-xl overflow-hidden">
              <img
                src={existingThumbnail}
                alt="Current thumbnail"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}

        {/* ─────────────────── Thumbnail Upload ─────────────────── */}
        <div className="bg-white/20 rounded-2xl p-6 shadow-md">
          <label className="block text-gray-700 mb-3">
            {thumbnail ? 'Replace Thumbnail' : 'Upload New Thumbnail'}
          </label>

          {/* Hidden input */}
          <input
            type="file"
            accept="image/*"
            ref={thumbnailInputRef}
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.[0]) setThumbnail(e.target.files[0]);
            }}
          />

          <div
            onClick={() => thumbnailInputRef.current?.click()}
            className="w-full p-6 border-2 border-dashed border-indigo-300 rounded-xl hover:bg-indigo-50 transition-all flex flex-col items-center gap-3 cursor-pointer"
          >
            <Image className="w-6 h-6 text-indigo-600" />
            <span className="text-gray-900">
              {thumbnail ? thumbnail.name : 'Upload Thumbnail'}
            </span>
          </div>
        </div>

        {/* ─────────────────── Title ─────────────────── */}
        <div className="bg-white/20 rounded-2xl p-6 shadow-md">
          <label className="block text-gray-700 mb-3">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter title..."
            className="w-full px-4 py-3 border border-indigo-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* ─────────────────── Description ─────────────────── */}
        <div className="bg-white/20 rounded-2xl p-6 shadow-md">
          <label className="block text-gray-700 mb-3">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="Enter description..."
            className="w-full px-4 py-3 border border-indigo-200 rounded-xl focus:ring-2 focus:ring-indigo-500 resize-none"
          />
        </div>

        {/* ─────────────────── Article File Upload ─────────────────── */}
        {contentType === 'article' && (
          <>
            {/* Existing Article Preview */}
            {existingArticleUrl && !articleFile && (
              <div className="bg-white/20 rounded-2xl p-6 shadow-md">
                <label className="block text-gray-700 mb-3">Current Article File</label>
                <div className="p-4 bg-indigo-50 rounded-lg">
                  <p className="text-indigo-700">
                    <a href={existingArticleUrl} target="_blank" rel="noopener noreferrer" className="underline">
                      Download current article file
                    </a>
                  </p>
                </div>
              </div>
            )}

            <div className="bg-white/20 rounded-2xl p-6 shadow-md">
              <label className="block text-gray-700 mb-3">
                {articleFile ? 'Replace Article File' : 'Upload Article File'}
              </label>
              <p className="text-gray-500 text-sm mb-3">Supported formats: PDF, DOC, DOCX, TXT</p>

              {/* Hidden input */}
              <input
                type="file"
                accept=".pdf,.doc,.docx,.txt,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
                ref={articleFileInputRef}
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.[0]) setArticleFile(e.target.files[0]);
                }}
              />

              <div
                onClick={() => articleFileInputRef.current?.click()}
                className="w-full p-6 border-2 border-dashed border-indigo-300 rounded-xl hover:bg-indigo-50 transition-all flex flex-col items-center gap-3 cursor-pointer"
              >
                <Upload className="w-6 h-6 text-indigo-600" />
                <span className="text-gray-900">
                  {articleFile ? articleFile.name : 'Click to upload article file'}
                </span>
              </div>

              {articleFile && (
                <div className="mt-3 p-3 bg-indigo-50 rounded-lg">
                  <p className="text-sm text-indigo-700">
                    Selected: {articleFile.name} ({(articleFile.size / 1024 / 1024).toFixed(2)} MB)
                  </p>
                </div>
              )}
            </div>
          </>
        )}

        {/* ─────────────────── Paid / Free ─────────────────── */}
        <div className="bg-white/20 rounded-2xl p-6 shadow-md">
          <label className="block text-gray-700 mb-3">Is this content paid?</label>

          <Select
            onValueChange={(val) => setIsPaid(val === 'paid')}
            value={isPaid ? 'paid' : 'free'}
          >
            <SelectTrigger className="w-full focus:outline-none">
              <SelectValue placeholder="Free" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="free">Free</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
            </SelectContent>
          </Select>

          {isPaid ? (
            <div className="mt-4">
              <label className="block text-gray-700 mb-2">Price</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter price..."
                className="w-full px-4 py-3 border border-indigo-200 rounded-xl"
              />
            </div>
          ) : null}
        </div>

        {/* ─────────────────── Publish Status ─────────────────── */}
        <div className="bg-white/20 rounded-2xl p-6 shadow-md">
          <label className="block text-gray-700 mb-3">Publish Status</label>

          <Select
            onValueChange={(val) => setStatus(val as 'draft' | 'published')}
            value={status}
          >
            <SelectTrigger className="w-full focus:outline-none">
              <SelectValue placeholder="Select publish status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="draft">Save as draft</SelectItem>
              <SelectItem value="published">Publish now</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* ─────────────────── Submit ─────────────────── */}
        <div
          onClick={handleSubmit}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl hover:shadow-lg transition-all cursor-pointer"
        >
          <span>Update {contentType === 'video' ? 'Video' : 'Article'}</span>
        </div>

      </div>
    </div>
  );
}