# Backend API Documentation

## Overview

This is the backend API server for the Intelligent Candidate Profiling application. It provides RESTful endpoints for LinkedIn extraction, resume parsing, candidate management, AI chat, and authentication.

## Architecture

```
backend/
├── server.js              # Main server file
├── routes/                # API route handlers
│   ├── linkedin.js       # LinkedIn extraction endpoints
│   ├── resume.js         # Resume parsing endpoints
│   ├── candidates.js     # Candidate CRUD endpoints
│   ├── chat.js           # AI chat endpoints
│   └── auth.js           # Authentication endpoints
├── services/              # Business logic
│   ├── linkedinService.js
│   ├── resumeParserService.js
│   ├── resumeParsers.js
│   ├── aiService.js
│   ├── candidateService.js
│   └── authService.js
└── package.json
```

## API Endpoints

### Health Check
- **GET** `/health`
- Returns server status

### LinkedIn Extraction
- **POST** `/api/linkedin/extract`
- **Body**: `{ "url": "..." }` or `{ "text": "..." }`
- Extracts candidate data from LinkedIn URL or text

### Resume Parsing
- **POST** `/api/resume/parse`
- **Content-Type**: `multipart/form-data`
- **Body**: FormData with `resume` file
- Parses resume file (PDF, DOC, DOCX, TXT)

### Candidates
- **GET** `/api/candidates` - Get all candidates
- **GET** `/api/candidates/:id` - Get candidate by ID
- **POST** `/api/candidates` - Create candidate
- **PUT** `/api/candidates/:id` - Update candidate
- **DELETE** `/api/candidates/:id` - Delete candidate

### AI Chat
- **POST** `/api/chat/message`
- **Body**: `{ "message": "...", "conversationHistory": [...] }`
- Generates AI chat response

### Authentication
- **POST** `/api/auth/signup` - Sign up
- **POST** `/api/auth/login` - Login
- **GET** `/api/auth/me` - Get current user (requires token)

## Response Format

All endpoints return JSON in this format:

```json
{
  "success": true,
  "data": {...},
  "message": "Optional message"
}
```

Error responses:

```json
{
  "success": false,
  "error": "Error message"
}
```

## Environment Variables

See `backend/.env.example` for all available configuration options.

## Getting Started

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and configure
3. Start server: `npm run dev`
4. Backend runs on `http://localhost:5000`

## Integration with Frontend

The frontend automatically connects to the backend API. Set `VITE_API_URL` in frontend `.env` to point to your backend URL (default: `http://localhost:5000/api`).

