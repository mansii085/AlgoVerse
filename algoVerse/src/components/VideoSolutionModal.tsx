import { useState, useEffect } from 'react';
import type { VideoSolution } from '../types';

interface VideoSolutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  problemId: string;
  problemTitle: string;
  youtubeQuery: string;
}

export default function VideoSolutionModal({
  isOpen,
  onClose,
  problemId,
  problemTitle,
  youtubeQuery
}: VideoSolutionModalProps) {
  const [videos, setVideos] = useState<VideoSolution[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<VideoSolution | null>(null);

  useEffect(() => {
    if (isOpen && youtubeQuery) {
      fetchVideos();
    }
  }, [isOpen, youtubeQuery]);

  const fetchVideos = async () => {
    setLoading(true);
    setError(null);

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      const response = await fetch(
        `${API_URL}/api/videos/${problemId}?query=${encodeURIComponent(youtubeQuery)}&maxResults=8`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch video solutions');
      }

      const data = await response.json();
      setVideos(data.videos || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching videos:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleVideoSelect = (video: VideoSolution) => {
    setSelectedVideo(video);
  };

  const handleBackToList = () => {
    setSelectedVideo(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-6xl max-h-[90vh] bg-gray-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div>
            <h2 className="text-2xl font-bold text-white">
              {selectedVideo ? 'Watch Video Solution' : 'Video Solutions'}
            </h2>
            <p className="text-gray-400 mt-1">{problemTitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined text-gray-400">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {loading && (
            <div className="flex items-center justify-center h-64">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-gray-400">Loading video solutions...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <p className="text-red-400 mb-4">{error}</p>
                <button
                  onClick={fetchVideos}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}

          {!loading && !error && selectedVideo && (
            <div className="space-y-6">
              <button
                onClick={handleBackToList}
                className="text-blue-400 hover:text-blue-300 flex items-center gap-2"
              >
                ← Back to video list
              </button>

              {/* Video Player */}
              <div className="aspect-video w-full bg-black rounded-lg overflow-hidden">
                <iframe
                  src={`${selectedVideo.url.replace('watch?v=', 'embed/')}?autoplay=1`}
                  title={selectedVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>

              {/* Video Info */}
              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-white">{selectedVideo.title}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">schedule</span>
                    {selectedVideo.duration}
                  </span>
                  {selectedVideo.viewCount && (
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">visibility</span>
                      {selectedVideo.viewCount}
                    </span>
                  )}
                  {selectedVideo.publishedAt && (
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">calendar_today</span>
                      {selectedVideo.publishedAt}
                    </span>
                  )}
                </div>
                <p className="text-gray-300">{selectedVideo.channelName}</p>
                <a
                  href={selectedVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors text-white"
                >
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                  Open in YouTube
                </a>
              </div>
            </div>
          )}

          {!loading && !error && !selectedVideo && videos.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {videos.map((video) => (
                <div
                  key={video.id}
                  className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-750 transition-colors cursor-pointer group"
                  onClick={() => handleVideoSelect(video)}
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-center justify-center">
                      <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-white text-4xl">play_arrow</span>
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 rounded text-xs text-white">
                      {video.duration}
                    </div>
                  </div>

                  {/* Video Info */}
                  <div className="p-4 space-y-2">
                    <h3 className="text-white font-medium line-clamp-2 group-hover:text-blue-400 transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-sm text-gray-400">{video.channelName}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      {video.viewCount && (
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">visibility</span>
                          {video.viewCount}
                        </span>
                      )}
                      {video.publishedAt && <span>{video.publishedAt}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && !error && !selectedVideo && videos.length === 0 && (
            <div className="flex items-center justify-center h-64">
              <p className="text-gray-400">No video solutions found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
