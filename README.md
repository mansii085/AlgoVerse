# AlgoVerse 🚀

A comprehensive Data Structures and Algorithms learning platform with video solutions, structured learning paths, and 500+ curated problems.

![AlgoVerse](https://img.shields.io/badge/DSA-Learning%20Platform-blue)
![React](https://img.shields.io/badge/React-19.1.1-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6)
![Node.js](https://img.shields.io/badge/Node.js-20.x-339933)

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Setup](#environment-setup)
- [Running the Application](#running-the-application)
- [Key Features Detailed](#key-features-detailed)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### 🎯 Core Features
- **500+ DSA Problems** - Curated collection covering all major topics
- **Video Solutions** - YouTube video integration for visual learning (8 videos per problem)
- **Study Flow** - 16-level structured learning roadmap from beginner to advanced
- **Multiple Solutions** - Different approaches for each problem (Brute Force, Optimal, etc.)
- **Smart Filtering** - Filter by difficulty, topic, tags, and categories
- **Interview Prep** - Company-specific problems (FAANG companies)
- **Dark Mode** - Eye-friendly dark theme support
- **Progress Tracking** - Track your learning journey
- **Responsive Design** - Works seamlessly on all devices

### 📚 Categories
- Arrays & Hashing
- Strings
- Linked Lists
- Trees & Graphs
- Dynamic Programming
- Binary Search
- Stack & Queue
- Heaps & Priority Queue
- Backtracking & Recursion
- And more...

## 🛠 Tech Stack

### Frontend
- **React 19.1.1** - Modern UI library
- **TypeScript** - Type-safe development
- **Vite 7.1.12** - Lightning-fast build tool
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Material Icons** - Icon system

### Backend
- **Node.js** - JavaScript runtime
- **Express 4.18.2** - Web framework
- **YouTube Data API v3** - Video integration
- **Axios** - HTTP client
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
AlgoVerse/
├── algoVerse/                    # Frontend application
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── InteractiveGridBackground.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── Parallax.tsx
│   │   │   ├── ProblemCard.tsx
│   │   │   └── VideoSolutionModal.tsx
│   │   ├── pages/               # Page components
│   │   │   ├── Home.tsx         # Landing page with stats
│   │   │   ├── Category.tsx     # Category listing & details
│   │   │   ├── Problems.tsx     # Problem listing with filters
│   │   │   ├── ProblemDetail.tsx # Individual problem page
│   │   │   ├── StudyFlow.tsx    # Learning roadmap
│   │   │   ├── About.tsx
│   │   │   └── Interview.tsx
│   │   ├── data/                # Data files
│   │   │   ├── problems.ts      # Problem definitions
│   │   │   ├── categories.ts    # Category data
│   │   │   └── solutions/       # 57+ individual solution files
│   │   ├── types/               # TypeScript types
│   │   ├── lib/                 # Utility functions
│   │   ├── assets/              # Static assets
│   │   └── App.tsx              # Main app component
│   ├── public/                  # Public assets
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
├── backend/                      # Backend API
│   ├── routes/
│   │   └── videos.js            # Video API routes
│   ├── services/
│   │   └── youtubeService.js    # YouTube integration
│   ├── server.js                # Express server
│   ├── package.json
│   ├── .env                     # Environment variables
│   └── README.md
├── ui/                          # UI prototypes (HTML)
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Git**
- **YouTube Data API Key** (optional - sample videos work without it)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/dewanggandhi01/AlgoVerse.git
cd AlgoVerse
```

2. **Install Frontend Dependencies**
```bash
cd algoVerse
npm install
```

3. **Install Backend Dependencies**
```bash
cd ../backend
npm install
```

## ⚙️ Environment Setup

### Backend Configuration
Create a `.env` file in the `backend` directory:

```env
# YouTube API Configuration (Optional)
YOUTUBE_API_KEY=your_youtube_api_key_here

# Server Configuration
PORT=3001
FRONTEND_URL=http://localhost:5173
```

**Note:** The application works with sample videos even without a YouTube API key.

### Frontend Configuration
Create a `.env` file in the `algoVerse` directory:

```env
VITE_API_URL=http://localhost:3001
```

## 🏃 Running the Application

### Option 1: Using Batch Scripts (Windows)

**Start Backend:**
```bash
cd backend
start-backend.bat
```

**Start Frontend:**
```bash
cd algoVerse
start-frontend.bat
```

### Option 2: Manual Start

**Start Backend:**
```bash
cd backend
npm start
```

**Start Frontend:**
```bash
cd algoVerse
npm run dev
```

### Access the Application
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3001
- **API Health Check:** http://localhost:3001/health

## 🎨 Key Features Detailed

### 1. Video Solutions Integration
- **8 curated videos** per problem
- Automatic fallback to sample videos
- Embedded YouTube player
- Direct YouTube links
- Video metadata (duration, views, channel, date)

### 2. Study Flow (16-Level Roadmap)
A structured learning path covering:
1. **Level 1-2:** Arrays, Strings, Hash Tables
2. **Level 3-4:** Linked Lists, Stack & Queue
3. **Level 5:** Binary Search
4. **Level 6-7:** Trees, Recursion & Backtracking
5. **Level 8:** Graphs - Fundamentals
6. **Level 9:** Dynamic Programming - Basics
7. **Level 10:** Heaps & Priority Queue
8. **Level 11-12:** Advanced Trees & Graphs
9. **Level 13:** Advanced Dynamic Programming
10. **Level 14:** Tries & Advanced Strings
11. **Level 15:** Advanced Techniques
12. **Level 16:** Mock Interviews & Practice

Each level includes:
- Detailed description
- Key topics covered
- Estimated duration
- Recommended problems
- Expandable problem list

### 3. Smart Problem Filtering
- **By Difficulty:** Easy, Medium, Hard
- **By Topic:** 30+ tags (Array, Graph, DP, etc.)
- **By Category:** 6 major categories
- **Search:** Find problems by name
- **Combined Filters:** Use multiple filters together

### 4. Enhanced Home Page
- Statistics dashboard (total problems, categories, completion rate)
- Quick action cards
- Featured categories
- Popular problems (sorted by frequency + acceptance rate)
- Learning path showcase
- Features highlight
- Call-to-action sections

### 5. Category Management
- View all categories
- Category-specific problem listing
- Problem type filtering
- Real-time problem counts
- Direct navigation to problems

## 📊 Data Structure

### Problem Schema
```typescript
interface Problem {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  tags: string[];
  companies?: string[];
  frequency?: 'Very High' | 'High' | 'Medium' | 'Low';
  examples: Example[];
  constraints: string[];
  acceptance: string;
  solutions?: Solution[];
  notes?: Notes;
  youtubeQuery?: string;
  solved: boolean;
}
```

### Video Solution Schema
```typescript
interface VideoSolution {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
  duration: string;
  views: string;
  publishedAt: string;
  url: string;
}
```

## 🔧 API Endpoints

### Video Solutions API
```
GET /api/videos/:problemId?query={searchQuery}&maxResults={number}
```

**Response:**
```json
{
  "success": true,
  "problemId": "two-sum",
  "videoCount": 8,
  "videos": [
    {
      "id": "video_id",
      "title": "Video Title",
      "thumbnail": "url",
      "channel": "Channel Name",
      "duration": "10:30",
      "views": "1.2M views",
      "publishedAt": "2 weeks ago",
      "url": "https://youtube.com/watch?v=..."
    }
  ]
}
```

### Health Check
```
GET /health
```

## 🎯 Development Scripts

### Frontend
```json
{
  "dev": "vite",           // Start dev server
  "build": "vite build",   // Production build
  "preview": "vite preview" // Preview production build
}
```

### Backend
```json
{
  "start": "node server.js",  // Start server
  "dev": "nodemon server.js"   // Development with auto-reload
}
```

## 🌟 Features Roadmap
- [ ] User authentication
- [ ] Problem submission & testing
- [ ] Progress tracking with database
- [ ] Discussion forum
- [ ] Code playground
- [ ] Contest mode
- [ ] Leaderboard
- [ ] AI-powered hints

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Dewang Gandhi**
- GitHub: [@dewanggandhi01](https://github.com/dewanggandhi01)

## 🙏 Acknowledgments

- LeetCode for problem inspiration
- YouTube creators for educational content
- React and Vite teams for amazing tools
- Open source community

## 📧 Contact

For questions or feedback, please open an issue on GitHub or contact through the repository.

---

**Happy Coding! 🚀**

Built with ❤️ by Dewang Gandhi
