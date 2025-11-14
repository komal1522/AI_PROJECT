# Quick Fix: OpenAI API Key Error

## 🚨 Error You're Seeing

```
OpenAI API key not configured
POST http://localhost:5000/api/chat/message 500 (Internal Server Error)
```

## ✅ Quick Fix (3 Steps)

### Step 1: Get Your OpenAI API Key

1. Go to: https://platform.openai.com/api-keys
2. Sign up or log in
3. Click **"Create new secret key"**
4. Copy the key (it starts with `sk-...`)

### Step 2: Add Key to Backend .env File

1. Open `backend\.env` file in your editor
2. Find this line:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```
3. Replace `your_openai_api_key_here` with your actual key:
   ```env
   OPENAI_API_KEY=sk-proj-abc123xyz...
   ```
4. **Save the file**

### Step 3: Restart Backend

1. Go to the backend terminal window
2. Press `Ctrl+C` to stop it
3. Run: `cd backend && npm run dev`
4. Wait for "Backend server running on http://localhost:5000"

---

## ✅ Verify It Works

1. Go to frontend: http://localhost:5173
2. Try sending a message in the chat
3. It should work now! 🎉

---

## 📝 File Location

- **Backend .env**: `backend\.env` (NOT root `.env`)
- Make sure the file is in the `backend` folder!

---

## 🐛 Still Not Working?

1. **Check backend console** - Look for error messages
2. **Verify .env file location** - Must be in `backend/` folder
3. **Check API key format** - Should start with `sk-`
4. **No quotes needed** - Just: `OPENAI_API_KEY=sk-...`
5. **Restart backend** - Always restart after changing .env

---

## 💡 Example .env File

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
OPENAI_API_KEY=sk-proj-abc123xyz789...
```

That's it! Just these 4 lines minimum.

---

**Need more help?** See `SETUP_ENV.md` for detailed instructions.

