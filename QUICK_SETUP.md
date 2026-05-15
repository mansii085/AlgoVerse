# 🚀 Quick Setup Guide - Video Solutions Feature

## Prerequisites
- Node.js 18+ installed
- YouTube Data API v3 key (get from Google Cloud Console)

## ⚡ 5-Minute Setup

### 1. Backend Setup (2 minutes)

```powershell
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and add your YouTube API key
# YOUTUBE_API_KEY=your_key_here

# Start backend server
npm start
```

Backend will run on `http://localhost:3001`

### 2. Frontend Setup (2 minutes)

```powershell
# Navigate to frontend (from root)
cd algoVerse

# Create .env file
cp .env.example .env

# Content should be:
# VITE_API_URL=http://localhost:3001

# Install dependencies (if not already done)
npm install

# Start development server
npm run dev
```

Frontend will run on `http://localhost:5173`

### 3. Get YouTube API Key (1 minute)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create/select project
3. Enable "YouTube Data API v3"
4. Create API Key in Credentials
5. Copy key to `backend/.env`

## 🧪 Test the Feature

1. Open `http://localhost:5173`
2. Navigate to any problem (e.g., Two Sum)
3. Click "See Video Solutions" button
4. Videos should load in modal

## ✅ Success Indicators

- ✅ Backend console shows: "🚀 Server running on http://localhost:3001"
- ✅ Backend console shows: "📺 YouTube API Status: ✅ Configured"
- ✅ Frontend loads without errors
- ✅ Clicking video button opens modal
- ✅ Videos display with thumbnails

## 🐛 Quick Troubleshooting

### Backend not starting
```powershell
# Check if .env exists
ls backend/.env

# Verify API key is set
cat backend/.env | Select-String "YOUTUBE_API_KEY"
```

### Videos not loading
```powershell
# Test backend API directly
curl http://localhost:3001/health
curl "http://localhost:3001/api/videos/two-sum?query=Two%20Sum%20LeetCode"
```

### CORS errors
Make sure `backend/.env` has:
```
FRONTEND_URL=http://localhost:5173
```

## 📖 Full Documentation

See `VIDEO_SOLUTIONS_FEATURE.md` for complete documentation.

## 🎯 What's Working Now

✅ Backend API with YouTube integration  
✅ Video modal component  
✅ Problem detail page  
✅ Sample problems with video queries  

## 📝 Next Steps

1. Add `youtubeQuery` to remaining problems
2. Test on different problems
3. Deploy to production
4. Add caching for better performance

## 💡 Example Problem Structure

```typescript
{
  id: 'two-sum',
  title: 'Two Sum',
  // ... other fields ...
  youtubeQuery: 'Two Sum LeetCode explanation', // ← This enables videos
}
```

---

**Happy Coding! 🎉**
