import express from 'express';
import { searchYouTubeVideos } from '../services/youtubeService.js';

const router = express.Router();

/**
 * GET /api/videos/:problemId
 * Fetch YouTube video solutions for a specific problem
 * Query params:
 *   - query: YouTube search query (required)
 *   - maxResults: Number of videos to return (default: 8)
 */
router.get('/:problemId', async (req, res) => {
  try {
    const { problemId } = req.params;
    const { query, maxResults = 8 } = req.query;

    if (!query) {
      return res.status(400).json({ 
        error: 'Missing query parameter',
        message: 'Please provide a youtubeQuery parameter' 
      });
    }

    console.log(`📺 Fetching videos for problem: ${problemId}`);
    console.log(`🔍 Search query: ${query}`);

    const videos = await searchYouTubeVideos(query, maxResults);

    res.json({
      problemId,
      query,
      count: videos.length,
      videos
    });

  } catch (error) {
    console.error('❌ Error fetching videos:', error.message);
    res.status(500).json({ 
      error: 'Failed to fetch videos',
      message: error.message 
    });
  }
});

/**
 * POST /api/videos/search
 * Search videos with custom query
 */
router.post('/search', async (req, res) => {
  try {
    const { query, maxResults = 8 } = req.body;

    if (!query) {
      return res.status(400).json({ 
        error: 'Missing query',
        message: 'Please provide a search query' 
      });
    }

    const videos = await searchYouTubeVideos(query, maxResults);

    res.json({
      query,
      count: videos.length,
      videos
    });

  } catch (error) {
    console.error('❌ Error searching videos:', error.message);
    res.status(500).json({ 
      error: 'Failed to search videos',
      message: error.message 
    });
  }
});

export default router;
