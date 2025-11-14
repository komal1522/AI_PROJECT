# Quick Start Guide - Get Running in 5 Minutes

## 🚀 Fastest Way to Run (Demo Mode)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Dev Server
```bash
npm run dev
```

### Step 3: Open Browser
Go to: `http://localhost:5173` (or the port shown in terminal)

**That's it!** The app will work in demo mode without any configuration.

---

## ✅ What Works in Demo Mode

- ✅ All UI/UX features
- ✅ Navigation between pages
- ✅ Chat interface (simulated AI responses)
- ✅ Resume upload (basic text extraction)
- ✅ Dashboard (data stored locally)
- ✅ Forms with auto-fill indicators
- ✅ Search, filter, sort

**Note:** Data is lost on page refresh (stored in memory)

---

## 🔧 If You Get Errors

### Error: "Cannot find module"
```bash
# Solution: Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Error: "Port already in use"
```bash
# Solution: Use different port
npm run dev -- --port 3000
```

### Error: "Firebase invalid API key"
- ✅ **This is OK!** App works without Firebase
- Just ignore it or remove Firebase keys from `.env`

### Error: "OpenAI API key not configured"
- ✅ **This is OK!** App uses simulated responses
- Just ignore it

---

## 📝 To Enable Full Features (Optional)

### 1. Firebase (Database + Auth)
- Follow `FIREBASE_SETUP.md`
- Add Firebase keys to `.env`

### 2. OpenAI (Real AI Chat)
- Get key from https://platform.openai.com/
- Add to `.env`: `VITE_OPENAI_API_KEY=sk-your_key`

---

## 🎯 Current Status Check

Run this to verify everything is installed:
```bash
npm list --depth=0
```

Should show all packages installed.

---

## 🐛 Still Having Issues?

1. **Check Node.js version:**
   ```bash
   node --version
   ```
   Should be v16 or higher

2. **Clear everything and reinstall:**
   ```bash
   rm -rf node_modules package-lock.json node_modules/.vite
   npm install
   npm run dev
   ```

3. **Check browser console:**
   - Press F12
   - Look at Console tab
   - Share any red errors

---

## ✅ Success Indicators

**✅ App is working if:**
- Dev server starts without errors
- Browser opens to localhost
- You can see the landing page
- Navigation works
- No critical errors in console

**❌ App has issues if:**
- Dev server won't start
- Browser shows blank page
- Many errors in console
- Can't navigate between pages

---

## 📞 Quick Troubleshooting

| Issue | Quick Fix |
|-------|-----------|
| Won't start | `npm install` then `npm run dev` |
| Module errors | Delete `node_modules`, reinstall |
| Port busy | Use `--port 3000` flag |
| Firebase error | Remove Firebase keys from `.env` |
| Blank page | Check browser console for errors |

---

**The app should work right now in demo mode!** 🎉

Just run `npm run dev` and open the browser!

