# Quick Start - Backend Setup (5 Minutes)

## 🚀 Get Backend Running Fast

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Create Environment File
```bash
cp .env.example .env
```

### Step 3: Add OpenAI API Key
Edit `backend/.env` and add:
```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
FRONTEND_URL=http://localhost:5173
```

### Step 4: Start Backend
```bash
npm run dev
```

Backend will start on **http://localhost:5000**

### Step 5: Verify It's Working
Open: http://localhost:5000/health

You should see: `{"status":"ok",...}`

---

## ✅ That's It!

Your backend is now running. The frontend will automatically connect to it.

**Next:** Start the frontend in another terminal:
```bash
npm run dev
```

---

## 🐛 Troubleshooting

**Port 5000 already in use?**
- Change `PORT=5001` in `backend/.env`
- Update frontend `.env`: `VITE_API_URL=http://localhost:5001/api`

**Backend won't start?**
- Check Node.js version: `node --version` (need 18+)
- Delete `backend/node_modules` and run `npm install` again

**API errors?**
- Verify OpenAI API key is correct
- Check backend console for error messages

---

**Backend is ready!** 🎉

