# AlgoVerse Backend - Setup Guide

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Get YouTube Data API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or select existing)
3. Enable **YouTube Data API v3**
4. Create credentials (API Key)
5. Copy the API key

### 3. Configure Environment

```bash
# Copy example env file
cp .env.example .env

# Edit .env and add your API key
YOUTUBE_API_KEY=your_actual_api_key_here
```

### 4. Start Backend Server

```bash
npm start
# or for development with auto-reload
npm run dev
```

Server will run on `http://localhost:3001`

## 📡 API Endpoints

### Get Video Solutions for a Problem
```http
GET /api/videos/:problemId?query=Two%20Sum%20LeetCode&maxResults=8
```

**Response:**
```json
{
  "problemId": "two-sum",
  "query": "Two Sum LeetCode explanation",
  "count": 8,
  "videos": [
    {
      "id": "KLlXCFG5TnA",
      "title": "Two Sum - Leetcode Solution Explained",
      "thumbnail": "https://i.ytimg.com/...",
      "channelName": "NeetCode",
      "duration": "8:45",
      "viewCount": "1.2M views",
      "publishedAt": "2 years ago",
      "url": "https://www.youtube.com/watch?v=...",
      "embedUrl": "https://www.youtube.com/embed/..."
    }
  ]
}
```

### Search Videos (Custom Query)
```http
POST /api/videos/search
Content-Type: application/json

{
  "query": "Dynamic Programming explained",
  "maxResults": 5
}
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `YOUTUBE_API_KEY` | Your YouTube Data API v3 key | Required |
| `PORT` | Server port | 3001 |
| `NODE_ENV` | Environment (development/production) | development |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:5173 |

### YouTube API Quota

- **Daily Quota:** 10,000 units
- **Search Request Cost:** ~100 units
- **Video Details Cost:** ~1 unit per video
- **Total per request:** ~108 units (search + 8 video details)

**Daily Capacity:** ~92 requests (10,000 / 108)

**Tip:** Implement caching to reduce API calls in production.

## 📦 Project Structure

```
backend/
├── server.js              # Express server setup
├── routes/
│   └── videos.js          # Video API routes
├── services/
│   └── youtubeService.js  # YouTube API integration
├── package.json
├── .env.example
└── README.md
```

## 🧪 Testing the API

### Using curl
```bash
# Health check
curl http://localhost:3001/health

# Get videos
curl "http://localhost:3001/api/videos/two-sum?query=Two%20Sum%20LeetCode"
```

### Using browser
Visit: `http://localhost:3001/api/videos/two-sum?query=Two%20Sum%20LeetCode`

## 🔐 Security Best Practices

1. **Never commit .env file** (already in .gitignore)
2. **Restrict API key** in Google Console:
   - Application restrictions: HTTP referrers
   - API restrictions: YouTube Data API v3 only
3. **Use environment variables** in production
4. **Implement rate limiting** for production
5. **Add request validation**

## 🚀 Production Deployment

### Option 1: Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Option 2: Railway
1. Connect GitHub repo
2. Add environment variables in dashboard
3. Deploy automatically

### Option 3: Render
1. Create new Web Service
2. Connect repository
3. Add environment variables
4. Deploy

## 🐛 Troubleshooting

### "YouTube API key is not configured"
- Check if `.env` file exists
- Verify `YOUTUBE_API_KEY` is set correctly
- Restart server after changing `.env`

### "YouTube API quota exceeded"
- Check quota in [Google Cloud Console](https://console.cloud.google.com/apis/api/youtube.googleapis.com/quotas)
- Implement caching
- Request quota increase from Google

### CORS errors
- Check `FRONTEND_URL` in `.env`
- Verify frontend is running on specified URL
- Check CORS middleware configuration

## 📚 YouTube Data API Resources

- [Official Documentation](https://developers.google.com/youtube/v3)
- [Search API Reference](https://developers.google.com/youtube/v3/docs/search/list)
- [Videos API Reference](https://developers.google.com/youtube/v3/docs/videos/list)
- [Quota Calculator](https://developers.google.com/youtube/v3/determine_quota_cost)

## 💡 Feature Enhancements

### Add Caching (Redis)
```bash
npm install redis
```

### Add Rate Limiting
```bash
npm install express-rate-limit
```

### Add Request Logging
```bash
npm install morgan
```

## 📞 Support

For issues or questions:
1. Check API key configuration
2. Verify YouTube API is enabled
3. Check server logs
4. Review Google Cloud Console for quota/errors
