# How to Start Frontend and Backend

## 🚀 Quick Start

### Option 1: Using Separate Terminals (Recommended)

**Terminal 1 - Backend:**
```powershell
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```powershell
npm run dev
```

### Option 2: Using npm Scripts

**Start Backend:**
```powershell
npm run backend:dev
```

**Start Frontend (in another terminal):**
```powershell
npm run dev
```

### Option 3: Using PowerShell (Both in Background)

```powershell
# Start backend in new window
cd backend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev"
cd ..

# Start frontend
npm run dev
```

---

## ✅ Verify Servers Are Running

### Backend Health Check
Open in browser: http://localhost:5000/health

Should see:
```json
{"status":"ok","message":"Candidate Profiling API is running",...}
```

### Frontend
Open in browser: http://localhost:5173

Should see the landing page.

---

## 🔧 Configuration

Before starting, make sure:

1. **Backend `.env` file exists** (`backend/.env`)
   - Copy from `backend/.env.example` if needed
   - Add your `OPENAI_API_KEY`

2. **Dependencies installed**
   - Backend: `cd backend && npm install`
   - Frontend: `npm install`

---

## 📝 Default Ports

- **Backend**: http://localhost:5000
- **Frontend**: http://localhost:5173

---

## 🐛 Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Verify `backend/.env` file exists
- Check backend console for errors

### Frontend can't connect to backend
- Ensure backend is running first
- Check `VITE_API_URL` in frontend `.env` (default: `http://localhost:5000/api`)
- Check CORS settings in backend

### Port already in use
- Change `PORT` in `backend/.env`
- Or kill the process using the port

---

## 🎉 Success!

When both servers are running:
- ✅ Backend API: http://localhost:5000
- ✅ Frontend UI: http://localhost:5173
- ✅ API Health: http://localhost:5000/health

**You're all set!** 🚀

