# Full Stack Setup Guide

## 🎯 Complete Working Model Setup

This guide will help you set up both the frontend and backend to create a fully working application.

---

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- OpenAI API key (required for AI features)
- Optional: Proxycurl API key (for LinkedIn)
- Optional: Affinda API key (for resume parsing)
- Optional: Firebase account (for database)

---

## 🚀 Quick Start (5 Minutes)

### Step 1: Install Frontend Dependencies

```bash
npm install
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

Or use the shortcut:
```bash
npm run backend:install
```

### Step 3: Configure Backend

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and add at minimum:
```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
FRONTEND_URL=http://localhost:5173
```

### Step 4: Configure Frontend

Create `src/.env` (or root `.env`) and add:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 5: Start Both Servers

**Option A: Run separately (recommended for development)**

Terminal 1 - Backend:
```bash
npm run backend:dev
```

Terminal 2 - Frontend:
```bash
npm run dev
```

**Option B: Run together (if you have concurrently installed)**

```bash
npm install -g concurrently
npm run dev:full
```

---

## ✅ Verify Installation

1. **Backend Health Check**
   - Open: http://localhost:5000/health
   - Should see: `{"status":"ok",...}`

2. **Frontend**
   - Open: http://localhost:5173
   - Should see the landing page

3. **Test LinkedIn Extraction**
   - Go to Chat page
   - Type: `https://linkedin.com/in/test`
   - Should extract data (or show error if API not configured)

---

## 🔧 Configuration Details

### Backend Configuration (`backend/.env`)

```env
# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Required: OpenAI API Key
OPENAI_API_KEY=sk-...

# Optional: LinkedIn Extraction
PROXYCURL_API_KEY=...

# Optional: Resume Parsing
AFFINDA_API_KEY=...

# Optional: Database (Firebase)
FIREBASE_SERVICE_ACCOUNT={"type":"service_account",...}

# Optional: JWT Secret
JWT_SECRET=your-secret-key
```

### Frontend Configuration (`.env`)

```env
# Backend API URL
VITE_API_URL=http://localhost:5000/api

# Optional: Direct Firebase (fallback)
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_PROJECT_ID=...
```

---

## 📁 Project Structure

```
AI_Project/
├── src/                    # Frontend React app
│   ├── components/        # UI components
│   ├── pages/             # Page components
│   ├── services/          # Frontend services (call backend)
│   └── config/            # Configuration
├── backend/               # Backend Express API
│   ├── routes/           # API routes
│   ├── services/         # Business logic
│   └── server.js         # Main server
└── package.json          # Frontend dependencies
```

---

## 🔄 How It Works

### Request Flow

```
Frontend (React)
    ↓
API Client (src/config/api.js)
    ↓
Backend API (Express)
    ↓
Backend Services
    ↓
External APIs (OpenAI, Proxycurl, etc.)
    ↓
Response back to Frontend
```

### Example: LinkedIn Extraction

1. User enters LinkedIn URL in chat
2. Frontend calls: `POST /api/linkedin/extract`
3. Backend receives request
4. Backend calls Proxycurl API (or OpenAI)
5. Backend processes and structures data
6. Backend returns JSON response
7. Frontend displays extracted data

---

## 🐛 Troubleshooting

### Backend won't start
- Check port 5000 is not in use
- Verify `.env` file exists in `backend/` directory
- Check all dependencies installed: `cd backend && npm install`

### Frontend can't connect to backend
- Verify backend is running: http://localhost:5000/health
- Check `VITE_API_URL` in frontend `.env`
- Check CORS settings in `backend/server.js`

### API errors
- Check API keys are correct in `backend/.env`
- Check backend console for error messages
- Verify OpenAI API key is valid

### CORS errors
- Ensure `FRONTEND_URL` in backend `.env` matches frontend URL
- Check browser console for CORS error details

---

## 🚀 Production Deployment

### Backend Deployment

1. Set `NODE_ENV=production`
2. Use process manager (PM2):
   ```bash
   npm install -g pm2
   pm2 start backend/server.js --name candidate-api
   ```
3. Set up reverse proxy (nginx)
4. Configure SSL/HTTPS
5. Set environment variables on hosting platform

### Frontend Deployment

1. Build frontend: `npm run build`
2. Deploy `dist/` folder to hosting (Vercel, Netlify, etc.)
3. Set `VITE_API_URL` to production backend URL

---

## 📊 Features Status

| Feature | Frontend | Backend | Status |
|---------|----------|---------|--------|
| LinkedIn Extraction | ✅ | ✅ | Working |
| Resume Parsing | ✅ | ✅ | Working |
| AI Chat | ✅ | ✅ | Working |
| Candidate Management | ✅ | ✅ | Working |
| Authentication | ✅ | ✅ | Working |
| Database Storage | ✅ | ✅ | Optional (Firebase) |

---

## 🎉 You're All Set!

Your full-stack application is now ready. The backend handles all API processing, and the frontend provides a beautiful UI.

**Next Steps:**
1. Test all features
2. Add your API keys
3. Customize as needed
4. Deploy to production

---

## 📚 Additional Resources

- Backend API Docs: `README_BACKEND.md`
- Backend Setup: `BACKEND_SETUP.md`
- Frontend Setup: `SETUP_INSTRUCTIONS.md`
- Troubleshooting: `TROUBLESHOOTING.md`

---

**Happy Coding!** 🚀

