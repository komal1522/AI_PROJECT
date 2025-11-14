# Environment Configuration Guide

## 🔑 Setting Up Your .env File

### Step 1: Get Your OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the key (starts with `sk-...`)

### Step 2: Add API Key to Backend

Edit `backend/.env` file and replace:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

With your actual key:

```env
OPENAI_API_KEY=sk-your-actual-key-here
```

### Step 3: Restart Backend Server

After adding the API key, restart the backend:

1. Stop the backend (Ctrl+C in backend terminal)
2. Start it again: `cd backend && npm run dev`

---

## ✅ Quick Setup

### Minimum Required Configuration

For the app to work, you only need:

```env
OPENAI_API_KEY=sk-your-key-here
PORT=5000
FRONTEND_URL=http://localhost:5173
```

### Full Configuration (Optional)

```env
# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Required: OpenAI
OPENAI_API_KEY=sk-your-key-here

# Optional: LinkedIn (better extraction)
PROXYCURL_API_KEY=your_proxycurl_key

# Optional: Resume Parsing (better extraction)
AFFINDA_API_KEY=your_affinda_key

# Optional: Database
FIREBASE_SERVICE_ACCOUNT={"type":"service_account",...}
```

---

## 🐛 Troubleshooting

### Error: "OpenAI API key not configured"

**Solution:**
1. Check `backend/.env` file exists
2. Verify `OPENAI_API_KEY` is set (no quotes needed)
3. Restart backend server after adding key
4. Check backend console for errors

### Error: "Invalid API key"

**Solution:**
1. Verify key starts with `sk-`
2. Check for extra spaces or quotes
3. Make sure key is active in OpenAI dashboard
4. Regenerate key if needed

### Backend not reading .env

**Solution:**
1. Ensure `.env` is in `backend/` folder (not root)
2. Check file is named exactly `.env` (not `.env.txt`)
3. Restart backend server
4. Check backend console for environment variable loading

---

## 📝 File Location

- **Backend .env**: `backend/.env`
- **Frontend .env**: `.env` (root directory, optional)

---

## 🔒 Security Notes

1. **Never commit `.env` file** - It's in `.gitignore`
2. **Don't share your API keys** - Keep them secret
3. **Use different keys** for development and production
4. **Rotate keys** if exposed

---

## ✅ Verification

After setup, test the backend:

```bash
curl http://localhost:5000/health
```

Then test AI chat in the frontend - it should work!

---

**Need help?** Check `TROUBLESHOOTING.md` for more solutions.

