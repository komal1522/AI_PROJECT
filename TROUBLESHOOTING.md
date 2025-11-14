# Troubleshooting Guide - Common Issues & Solutions

## 🚨 Common Issues

### Issue 1: App Won't Start / Dev Server Errors

**Symptoms:**
- `npm run dev` fails
- Module not found errors
- Import errors

**Solutions:**

1. **Clear node_modules and reinstall:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Check Node.js version:**
   ```bash
   node --version
   ```
   Should be v16 or higher. If not, update Node.js.

3. **Clear Vite cache:**
   ```bash
   rm -rf node_modules/.vite
   npm run dev
   ```

---

### Issue 2: Firebase Errors

**Symptoms:**
- `Firebase: Error (auth/invalid-api-key)`
- Firebase initialization errors

**Solutions:**

**Option A: Use Demo Mode (No Firebase)**
1. Remove or comment out Firebase keys in `.env`
2. Restart dev server
3. App will work without Firebase

**Option B: Fix Firebase Config**
1. Check `.env` file exists
2. Verify all Firebase keys are correct
3. Make sure keys don't have quotes around them
4. Restart dev server

**Correct `.env` format:**
```env
VITE_FIREBASE_API_KEY=AIzaSy...actual_key_here
VITE_FIREBASE_PROJECT_ID=your-project-id
```

**Wrong format:**
```env
VITE_FIREBASE_API_KEY="AIzaSy..."  # Don't use quotes
VITE_FIREBASE_API_KEY=your_firebase_api_key  # Don't use placeholder
```

---

### Issue 3: OpenAI Errors

**Symptoms:**
- `OpenAI API key not configured`
- AI chat not working

**Solutions:**

1. **For Demo Mode (No OpenAI):**
   - App will use simulated responses automatically
   - No action needed

2. **To Enable OpenAI:**
   - Get API key from https://platform.openai.com/
   - Add to `.env`: `VITE_OPENAI_API_KEY=sk-your_key_here`
   - Restart dev server

---

### Issue 4: Resume Upload Not Working

**Symptoms:**
- Resume upload fails
- Parsing errors

**Solutions:**

1. **Check file format:**
   - PDF works best
   - DOC/DOCX may have limited support

2. **For Better Parsing:**
   - Set up Affinda API (see SETUP_INSTRUCTIONS.md)
   - Or use OpenAI for AI extraction

3. **Basic Parsing (No API):**
   - App will use basic regex extraction
   - May not extract all fields perfectly

---

### Issue 5: Port Already in Use

**Symptoms:**
- `Port 5173 is in use`

**Solutions:**

1. **Kill the process:**
   ```bash
   # Windows PowerShell
   netstat -ano | findstr :5173
   taskkill /PID <PID> /F
   
   # Or just use the next available port
   ```

2. **Use different port:**
   ```bash
   npm run dev -- --port 3000
   ```

---

### Issue 6: Import/Module Errors

**Symptoms:**
- `Cannot find module`
- `Module not found`

**Solutions:**

1. **Reinstall dependencies:**
   ```bash
   npm install
   ```

2. **Check file paths:**
   - Make sure all imports use correct paths
   - Check file extensions (.jsx vs .js)

3. **Clear cache:**
   ```bash
   rm -rf node_modules/.vite
   npm run dev
   ```

---

### Issue 7: Browser Console Errors

**Common Errors:**

**Error: "Firebase not configured"**
- ✅ This is OK! App works in demo mode
- To fix: Set up Firebase (see FIREBASE_SETUP.md)

**Error: "OpenAI API key not configured"**
- ✅ This is OK! App uses simulated responses
- To fix: Add OpenAI key to `.env`

**Error: "Cannot read property of undefined"**
- Check browser console for specific line
- Usually means a service isn't initialized properly

---

## 🔧 Quick Fixes

### Fix 1: Complete Reset

```bash
# 1. Stop dev server (Ctrl+C)

# 2. Clean everything
rm -rf node_modules package-lock.json node_modules/.vite

# 3. Reinstall
npm install

# 4. Start fresh
npm run dev
```

### Fix 2: Check Environment Variables

```bash
# Check if .env exists
ls -la .env  # or dir .env on Windows

# If it doesn't exist, create it:
cp .env.example .env

# Edit .env and add your keys (or leave empty for demo mode)
```

### Fix 3: Verify Installation

```bash
# Check if all packages installed
npm list --depth=0

# Should show:
# - firebase
# - openai
# - axios
# - pdf-parse
# - react
# - react-dom
# - etc.
```

---

## 📋 Step-by-Step Debugging

### Step 1: Check Dev Server
```bash
npm run dev
```
- Should start without errors
- Should show localhost URL

### Step 2: Check Browser Console
- Open browser DevTools (F12)
- Check Console tab for errors
- Check Network tab for failed requests

### Step 3: Check Environment
```bash
# Verify .env file
cat .env  # or type .env on Windows
```

### Step 4: Test Basic Functionality
1. Open app in browser
2. Try navigating between pages
3. Try chat interface
4. Check console for errors

---

## 🆘 Still Not Working?

### Get Help:

1. **Check Browser Console:**
   - Press F12
   - Look at Console tab
   - Copy error messages

2. **Check Terminal:**
   - Look at npm run dev output
   - Copy any error messages

3. **Common Issues:**
   - Missing dependencies → Run `npm install`
   - Wrong Node version → Update Node.js
   - Port conflict → Use different port
   - Environment variables → Check `.env` file

---

## ✅ Verification Checklist

- [ ] Node.js v16+ installed
- [ ] `npm install` completed successfully
- [ ] `.env` file exists (can be empty for demo)
- [ ] `npm run dev` starts without errors
- [ ] Browser opens to localhost
- [ ] No critical errors in browser console
- [ ] Can navigate between pages
- [ ] Chat interface loads

---

## 🎯 Demo Mode (No Configuration Needed)

The app works in **demo mode** without any API keys:

✅ **Works:**
- All UI/UX features
- Navigation
- Chat (simulated responses)
- Resume upload (basic parsing)
- Dashboard (local storage)
- Forms

❌ **Doesn't Work:**
- Data persistence (lost on refresh)
- Real AI responses
- Professional resume parsing
- User authentication

**To use demo mode:** Just don't add any API keys to `.env`!

---

## 📞 Need More Help?

1. Check error messages in browser console
2. Check terminal output
3. Verify all files are saved
4. Try the complete reset (Fix 1 above)
5. Check that you're in the correct directory

**Most common fix:** `npm install` and restart dev server! 🚀

