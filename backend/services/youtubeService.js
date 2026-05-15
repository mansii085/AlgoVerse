import axios from 'axios';

const YOUTUBE_API_BASE_URL = 'https://www.googleapis.com/youtube/v3';
const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;

/**
 * Format duration from ISO 8601 to readable format
 * PT1H2M10S -> 1:02:10
 * PT5M30S -> 5:30
 * PT45S -> 0:45
 */
function formatDuration(isoDuration) {
  const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return '0:00';

  const hours = parseInt(match[1] || 0);
  const minutes = parseInt(match[2] || 0);
  const seconds = parseInt(match[3] || 0);

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

/**
 * Format view count to readable format
 * 1234567 -> 1.2M views
 * 12345 -> 12K views
 */
function formatViewCount(count) {
  const num = parseInt(count);
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M views`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K views`;
  }
  return `${num} views`;
}

/**
 * Format published date to relative time
 * 2023-12-19 -> 2 months ago
 */
function formatPublishedDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = now - date;
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) return 'Today';
  if (diffInDays === 1) return 'Yesterday';
  if (diffInDays < 7) return `${diffInDays} days ago`;
  if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
  if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`;
  return `${Math.floor(diffInDays / 365)} years ago`;
}

/**
 * Search YouTube videos for a given query
 * @param {string} query - Search query (e.g., "Two Sum LeetCode explanation")
 * @param {number} maxResults - Maximum number of results (default: 8)
 * @returns {Promise<Array>} Array of video objects
 */
/**
 * Generate sample videos when YouTube API is not available
 */
function generateSampleVideos(query, maxResults = 8) {
  const sampleVideos = [
    {
      id: 'demo1',
      title: `${query} - Complete Explanation`,
      thumbnail: 'https://i.ytimg.com/vi/8hly31xKli0/mqdefault.jpg',
      thumbnailHigh: 'https://i.ytimg.com/vi/8hly31xKli0/hqdefault.jpg',
      channelName: 'NeetCode',
      channelId: 'UC_mYaQAE6-71rjSN6CeCA-g',
      duration: '15:30',
      durationRaw: 'PT15M30S',
      viewCount: '1.2M views',
      viewCountRaw: '1234567',
      publishedAt: '3 months ago',
      publishedAtRaw: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
      description: `Learn how to solve this problem efficiently.`,
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
      embedUrl: 'https://www.youtube.com/embed/8hly31xKli0'
    },
    {
      id: 'demo2',
      title: `${query} - Step by Step Solution`,
      thumbnail: 'https://i.ytimg.com/vi/tWVWeAqZ0WU/mqdefault.jpg',
      thumbnailHigh: 'https://i.ytimg.com/vi/tWVWeAqZ0WU/hqdefault.jpg',
      channelName: 'Abdul Bari',
      channelId: 'UCZCFT11CWBi3MHNlGf019nw',
      duration: '12:45',
      durationRaw: 'PT12M45S',
      viewCount: '850K views',
      viewCountRaw: '850000',
      publishedAt: '6 months ago',
      publishedAtRaw: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'Detailed walkthrough with examples.',
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
      embedUrl: 'https://www.youtube.com/embed/tWVWeAqZ0WU'
    },
    {
      id: 'demo3',
      title: `${query} - Optimal Approach`,
      thumbnail: 'https://i.ytimg.com/vi/OKcrLfR-8mE/mqdefault.jpg',
      thumbnailHigh: 'https://i.ytimg.com/vi/OKcrLfR-8mE/hqdefault.jpg',
      channelName: 'Tech With Tim',
      channelId: 'UC4JX40jDee_tINbkjycV4Sg',
      duration: '18:20',
      durationRaw: 'PT18M20S',
      viewCount: '420K views',
      viewCountRaw: '420000',
      publishedAt: '2 months ago',
      publishedAtRaw: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'Learn the most efficient solution.',
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
      embedUrl: 'https://www.youtube.com/embed/OKcrLfR-8mE'
    },
    {
      id: 'demo4',
      title: `${query} - Interview Tips`,
      thumbnail: 'https://i.ytimg.com/vi/JnBKBEtTTMI/mqdefault.jpg',
      thumbnailHigh: 'https://i.ytimg.com/vi/JnBKBEtTTMI/hqdefault.jpg',
      channelName: 'Back To Back SWE',
      channelId: 'UCmJz2DV1a3yfgrR7GqRtUUA',
      duration: '22:15',
      durationRaw: 'PT22M15S',
      viewCount: '320K views',
      viewCountRaw: '320000',
      publishedAt: '4 months ago',
      publishedAtRaw: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'How to ace this in interviews.',
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
      embedUrl: 'https://www.youtube.com/embed/JnBKBEtTTMI'
    },
    {
      id: 'demo5',
      title: `${query} - Visual Explanation`,
      thumbnail: 'https://i.ytimg.com/vi/X2jdXkg1EjI/mqdefault.jpg',
      thumbnailHigh: 'https://i.ytimg.com/vi/X2jdXkg1EjI/hqdefault.jpg',
      channelName: 'Tushar Roy',
      channelId: 'UCZLJf_R2sWyUtXSKiKlyvAw',
      duration: '16:40',
      durationRaw: 'PT16M40S',
      viewCount: '510K views',
      viewCountRaw: '510000',
      publishedAt: '5 months ago',
      publishedAtRaw: new Date(Date.now() - 150 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'Animated explanation of the algorithm.',
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
      embedUrl: 'https://www.youtube.com/embed/X2jdXkg1EjI'
    },
    {
      id: 'demo6',
      title: `${query} - Python Solution`,
      thumbnail: 'https://i.ytimg.com/vi/YBSt1jYwVfU/mqdefault.jpg',
      thumbnailHigh: 'https://i.ytimg.com/vi/YBSt1jYwVfU/hqdefault.jpg',
      channelName: 'Clément Mihailescu',
      channelId: 'UCaO6VoaYJv4kS-TQO_M-N_g',
      duration: '14:55',
      durationRaw: 'PT14M55S',
      viewCount: '680K views',
      viewCountRaw: '680000',
      publishedAt: '7 months ago',
      publishedAtRaw: new Date(Date.now() - 210 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'Clean Python implementation.',
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
      embedUrl: 'https://www.youtube.com/embed/YBSt1jYwVfU'
    },
    {
      id: 'demo7',
      title: `${query} - Time Complexity Analysis`,
      thumbnail: 'https://i.ytimg.com/vi/8kpoHNHV_QA/mqdefault.jpg',
      thumbnailHigh: 'https://i.ytimg.com/vi/8kpoHNHV_QA/hqdefault.jpg',
      channelName: 'William Fiset',
      channelId: 'UCD8yeTczadqdARzQUp29PJw',
      duration: '19:30',
      durationRaw: 'PT19M30S',
      viewCount: '290K views',
      viewCountRaw: '290000',
      publishedAt: '8 months ago',
      publishedAtRaw: new Date(Date.now() - 240 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'Deep dive into complexity.',
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
      embedUrl: 'https://www.youtube.com/embed/8kpoHNHV_QA'
    },
    {
      id: 'demo8',
      title: `${query} - Multiple Approaches`,
      thumbnail: 'https://i.ytimg.com/vi/wFP5Uiypublish/mqdefault.jpg',
      thumbnailHigh: 'https://i.ytimg.com/vi/wFP5Uiyublish/hqdefault.jpg',
      channelName: 'Errichto',
      channelId: 'UCBr_Fu6q9iHYQCh13jmpbrg',
      duration: '25:10',
      durationRaw: 'PT25M10S',
      viewCount: '195K views',
      viewCountRaw: '195000',
      publishedAt: '1 month ago',
      publishedAtRaw: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'Compare different solutions.',
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
      embedUrl: 'https://www.youtube.com/embed/wFP5Uiyublish'
    }
  ];

  return sampleVideos.slice(0, maxResults);
}

export async function searchYouTubeVideos(query, maxResults = 8) {
  // If no API key, return sample videos with search links
  if (!YOUTUBE_API_KEY || YOUTUBE_API_KEY === 'AIzaSyDemoKey_ReplaceWithYourActualKey') {
    console.log('⚠️  Using sample videos (YouTube API key not configured)');
    console.log('💡 Videos will link to YouTube search results for:', query);
    return generateSampleVideos(query, maxResults);
  }

  try {
    // Step 1: Search for videos
    const searchResponse = await axios.get(`${YOUTUBE_API_BASE_URL}/search`, {
      params: {
        key: YOUTUBE_API_KEY,
        q: query,
        part: 'snippet',
        type: 'video',
        maxResults: maxResults,
        order: 'relevance',
        videoDefinition: 'any',
        videoDuration: 'medium', // 4-20 minutes (good for tutorials)
        relevanceLanguage: 'en'
      }
    });

    const videoIds = searchResponse.data.items.map(item => item.id.videoId).join(',');

    if (!videoIds) {
      return [];
    }

    // Step 2: Get video details (duration, view count, etc.)
    const detailsResponse = await axios.get(`${YOUTUBE_API_BASE_URL}/videos`, {
      params: {
        key: YOUTUBE_API_KEY,
        id: videoIds,
        part: 'snippet,contentDetails,statistics'
      }
    });

    // Step 3: Format and return results
    const videos = detailsResponse.data.items.map(item => ({
      id: item.id,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails.medium.url,
      thumbnailHigh: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.medium.url,
      channelName: item.snippet.channelTitle,
      channelId: item.snippet.channelId,
      duration: formatDuration(item.contentDetails.duration),
      durationRaw: item.contentDetails.duration,
      viewCount: formatViewCount(item.statistics.viewCount),
      viewCountRaw: item.statistics.viewCount,
      publishedAt: formatPublishedDate(item.snippet.publishedAt),
      publishedAtRaw: item.snippet.publishedAt,
      description: item.snippet.description,
      url: `https://www.youtube.com/watch?v=${item.id}`,
      embedUrl: `https://www.youtube.com/embed/${item.id}`
    }));

    return videos;

  } catch (error) {
    console.error('❌ YouTube API error:', error.message);
    
    // Fallback to sample videos if API fails
    if (error.response?.status === 403) {
      console.log('⚠️  API quota exceeded - using sample videos');
    } else if (error.response?.status === 400) {
      console.log('⚠️  Invalid API request - using sample videos');
    } else {
      console.log('⚠️  API error - using sample videos');
    }
    
    return generateSampleVideos(query, maxResults);
  }
}

/**
 * Get video details by video ID
 * @param {string} videoId - YouTube video ID
 * @returns {Promise<Object>} Video details object
 */
export async function getVideoDetails(videoId) {
  if (!YOUTUBE_API_KEY) {
    throw new Error('YouTube API key is not configured');
  }

  try {
    const response = await axios.get(`${YOUTUBE_API_BASE_URL}/videos`, {
      params: {
        key: YOUTUBE_API_KEY,
        id: videoId,
        part: 'snippet,contentDetails,statistics'
      }
    });

    if (!response.data.items || response.data.items.length === 0) {
      throw new Error('Video not found');
    }

    const item = response.data.items[0];

    return {
      id: item.id,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails.high.url,
      channelName: item.snippet.channelTitle,
      duration: formatDuration(item.contentDetails.duration),
      viewCount: formatViewCount(item.statistics.viewCount),
      publishedAt: formatPublishedDate(item.snippet.publishedAt),
      description: item.snippet.description,
      url: `https://www.youtube.com/watch?v=${item.id}`,
      embedUrl: `https://www.youtube.com/embed/${item.id}`
    };

  } catch (error) {
    throw new Error(`Failed to get video details: ${error.message}`);
  }
}
