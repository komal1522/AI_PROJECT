# Firebase Setup Guide - Fix Invalid API Key Error

## 🔴 Current Error

You're seeing: `Firebase: Error (auth/invalid-api-key)`

This happens because Firebase is trying to initialize but the API key is missing or invalid.

## ✅ Solution Options

### Option 1: Set Up Firebase (Recommended for Production)

1. **Go to Firebase Console:**
   - Visit https://console.firebase.google.com/
   - Click "Add project" or select existing project

2. **Enable Firestore Database:**
   - Go to "Firestore Database" in left menu
   - Click "Create database"
   - Choose "Start in test mode" (for development)
   - Select a location

3. **Enable Authentication:**
   - Go to "Authentication" in left menu
   - Click "Get started"
   - Enable "Email/Password" provider
   - Click "Save"

4. **Get Your Config:**
   - Go to Project Settings (gear icon)
   - Scroll to "Your apps" section
   - Click on Web app icon (</>) or "Add app"
   - Register app with a nickname
   - Copy the config values

5. **Update .env File:**
   ```env
   VITE_FIREBASE_API_KEY=AIzaSy... (your actual key)
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   VITE_FIREBASE_APP_ID=1:123456789:web:abc123
   ```

6. **Restart Dev Server:**
   ```bash
   # Stop the server (Ctrl+C)
   npm run dev
   ```

### Option 2: Use Demo Mode (No Firebase Needed)

The app now works without Firebase! The error has been fixed with graceful fallbacks.

**What works without Firebase:**
- ✅ All UI/UX features
- ✅ Chat interface (with simulated AI)
- ✅ Resume upload (with basic parsing)
- ✅ Dashboard (data stored locally)
- ✅ Forms (local storage)

**What doesn't work:**
- ❌ Data persistence (lost on refresh)
- ❌ User authentication
- ❌ Multi-user support

**To use demo mode:**
1. Make sure `.env` file doesn't have Firebase keys, OR
2. Remove Firebase keys from `.env` file
3. Restart the app

The app will automatically detect Firebase is not configured and work in demo mode.

---

## 🔧 Quick Fix

### If you want to disable Firebase temporarily:

1. **Check if `.env` file exists:**
   ```bash
   # In project root
   ls -la .env
   ```

2. **If `.env` exists, comment out Firebase keys:**
   ```env
   # VITE_FIREBASE_API_KEY=your_firebase_api_key
   # VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   # ... etc
   ```

3. **Or delete `.env` file** (if you don't need it yet)

4. **Restart dev server:**
   ```bash
   npm run dev
   ```

---

## ✅ Verification

After setup, check browser console:

**✅ Success (Firebase configured):**
```
Firebase initialized successfully
```

**✅ Success (Demo mode):**
```
Firebase not configured. App will work in demo mode.
```

**❌ Error (Invalid key):**
```
Firebase: Error (auth/invalid-api-key)
```
→ Check your `.env` file has correct keys

---

## 📝 Firebase Security Rules

Once Firebase is set up, configure security rules:

1. Go to Firestore Database → Rules
2. Update rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /candidates/{candidateId} {
      // Allow read/write if user is authenticated and owns the data
      allow read, write: if request.auth != null && 
        (resource == null || resource.data.userId == request.auth.uid);
    }
  }
}
```

---

## 🎯 Current Status

✅ **Error Fixed!** The app now handles missing Firebase gracefully.

- ✅ Works without Firebase (demo mode)
- ✅ Works with Firebase (full features)
- ✅ No more crashes on invalid API key
- ✅ Clear console warnings

---

## 🚀 Next Steps

1. **For Demo:** Just restart the app - it will work!
2. **For Production:** Follow Option 1 above to set up Firebase
3. **For Testing:** Use demo mode first, then add Firebase later

---

**The error is now fixed! The app will work in demo mode without Firebase.** 🎉

