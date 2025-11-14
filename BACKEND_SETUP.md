# Backend Setup Guide

## 🚀 Quick Start

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and add your API keys:

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Required: OpenAI API Key
OPENAI_API_KEY=your_openai_api_key_here

# Optional: Proxycurl API Key (for LinkedIn)
PROXYCURL_API_KEY=your_proxycurl_api_key_here

# Optional: Affinda API Key (for resume parsing)
AFFINDA_API_KEY=your_affinda_api_key_here

# Optional: Firebase Admin SDK (for database)
FIREBASE_SERVICE_ACCOUNT={"type":"service_account",...}

# Optional: JWT Secret (change in production!)
JWT_SECRET=your-super-secret-jwt-key
```

### 3. Start the Backend Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The backend will start on `http://localhost:5000`

---

## 📡 API Endpoints

### Health Check
```
GET /health
```

### LinkedIn Extraction
```
POST /api/linkedin/extract
Body: { "url": "https://linkedin.com/in/..." }
OR
Body: { "text": "LinkedIn profile text..." }
```

### Resume Parsing
```
POST /api/resume/parse
Content-Type: multipart/form-data
Body: FormData with 'resume' file
```

### Candidates Management
```
GET    /api/candidates          # Get all candidates
GET    /api/candidates/:id      # Get candidate by ID
POST   /api/candidates          # Create candidate
PUT    /api/candidates/:id      # Update candidate
DELETE /api/candidates/:id      # Delete candidate
```

### AI Chat
```
POST /api/chat/message
Body: {
  "message": "user message",
  "conversationHistory": [...]
}
```

### Authentication
```
POST /api/auth/signup
POST /api/auth/login
GET  /api/auth/me (requires token)
```

---

## 🔧 Configuration Options

### Option 1: Backend Only (Recommended)
- Backend handles all API calls
- Frontend calls backend API
- Backend uses OpenAI/Proxycurl/Affinda

### Option 2: Backend + Firebase
- Backend for API processing
- Firebase for database storage
- Best of both worlds

### Option 3: Backend + In-Memory Storage
- Backend for API processing
- In-memory storage (data lost on restart)
- Good for development/testing

---

## 📦 Dependencies

- **express**: Web server framework
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variable management
- **axios**: HTTP client
- **openai**: OpenAI API client
- **multer**: File upload handling
- **firebase-admin**: Firebase Admin SDK
- **pdf-parse**: PDF text extraction
- **mammoth**: DOCX text extraction
- **jsonwebtoken**: JWT authentication

---

## 🐛 Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Verify all dependencies are installed
- Check `.env` file exists and has valid values

### CORS errors
- Ensure `FRONTEND_URL` in `.env` matches your frontend URL
- Check backend CORS configuration

### API errors
- Verify API keys are correct in `.env`
- Check backend logs for detailed error messages
- Ensure backend is running before starting frontend

---

## 🔐 Security Notes

1. **Never commit `.env` file** - It contains sensitive API keys
2. **Change JWT_SECRET** - Use a strong random string in production
3. **Use HTTPS** - In production, always use HTTPS
4. **Rate Limiting** - Consider adding rate limiting for production
5. **Input Validation** - Backend validates inputs, but add more as needed

---

## 📝 Development Workflow

1. Start backend: `cd backend && npm run dev`
2. Start frontend: `npm run dev` (in root directory)
3. Backend runs on `http://localhost:5000`
4. Frontend runs on `http://localhost:5173`
5. Frontend automatically connects to backend API

---

## ✅ Testing the Backend

### Test Health Check
```bash
curl http://localhost:5000/health
```

### Test LinkedIn Extraction
```bash
curl -X POST http://localhost:5000/api/linkedin/extract \
  -H "Content-Type: application/json" \
  -d '{"url": "https://linkedin.com/in/test"}'
```

### Test Resume Parsing
```bash
curl -X POST http://localhost:5000/api/resume/parse \
  -F "resume=@path/to/resume.pdf"
```

---

## 🚀 Production Deployment

1. Set `NODE_ENV=production` in `.env`
2. Use a process manager like PM2
3. Set up reverse proxy (nginx)
4. Configure SSL/HTTPS
5. Set up monitoring and logging
6. Use environment-specific API keys

---

**Backend is ready!** 🎉

