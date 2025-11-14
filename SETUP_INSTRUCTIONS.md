# Setup Instructions - Complete Implementation Guide

## 🚀 Quick Start

### Step 1: Install Dependencies

```bash
npm install
```

This will install:
- Firebase (database & auth)
- OpenAI (AI chat)
- Axios (API calls)
- pdf-parse (resume parsing)

### Step 2: Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Firestore Database** (Start in test mode)
4. Enable **Authentication** (Email/Password)
5. Go to Project Settings → General → Your apps → Web app
6. Copy the Firebase config

### Step 3: Set Up OpenAI

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Create an account and get API key
3. Add credits to your account ($5-10 is enough to start)

### Step 4: Create Environment File

Create `.env` file in root directory:

```env
# Firebase Configuration (Required for Database & Auth)
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# OpenAI Configuration (Required for AI Chat)
VITE_OPENAI_API_KEY=sk-your_openai_api_key

# Optional: Resume Parser API (Affinda)
VITE_AFFINDA_API_KEY=your_affinda_api_key

# Optional: LinkedIn Scraper API (Proxycurl)
VITE_PROXYCURL_API_KEY=your_proxycurl_api_key
```

### Step 5: Configure Firebase Security Rules

Go to Firestore Database → Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /candidates/{candidateId} {
      // Users can only access their own candidates
      allow read, write: if request.auth != null && 
        (resource == null || resource.data.userId == request.auth.uid);
    }
  }
}
```

### Step 6: Run the Application

```bash
npm run dev
```

---

## ✅ What's Implemented

### 1. **Firebase Database Integration** ✅
- ✅ Save candidates to Firestore
- ✅ Load candidates on app start
- ✅ Update candidates
- ✅ Delete candidates
- ✅ User-specific data (if authenticated)

### 2. **OpenAI Chat Integration** ✅
- ✅ Real AI responses using GPT-3.5-turbo
- ✅ Conversation history
- ✅ Fallback to simulated responses if API not configured
- ✅ Error handling

### 3. **Resume Parser Integration** ✅
- ✅ PDF parsing with pdf-parse
- ✅ AI-powered extraction (using OpenAI)
- ✅ Affinda API support (if configured)
- ✅ Fallback to basic regex extraction

### 4. **LinkedIn Integration** ✅
- ✅ Proxycurl API support
- ✅ Manual input with AI extraction
- ✅ URL detection and parsing

### 5. **Authentication System** ✅
- ✅ Firebase Authentication
- ✅ Login/Signup modal
- ✅ Protected routes
- ✅ User session management
- ✅ Logout functionality

---

## 🔧 Configuration Options

### Option 1: Full Implementation (Recommended)
- Configure Firebase (database + auth)
- Configure OpenAI (AI chat)
- Optional: Add Affinda for better resume parsing
- Optional: Add Proxycurl for LinkedIn scraping

### Option 2: Minimal Implementation
- Only Firebase (database + auth)
- Use simulated AI responses (no OpenAI needed)
- Use basic resume parsing (no API needed)

### Option 3: Demo Mode
- No configuration needed
- Everything works with simulated data
- Good for demos/presentations

---

## 📝 Features Breakdown

### **Works Without Configuration:**
- ✅ UI/UX components
- ✅ Routing
- ✅ Form with auto-fill indicators
- ✅ Dashboard UI
- ✅ Simulated responses (fallback)

### **Requires Configuration:**
- 🔑 Firebase: Database persistence & Authentication
- 🔑 OpenAI: Real AI chat responses
- 🔑 Affinda (Optional): Professional resume parsing
- 🔑 Proxycurl (Optional): LinkedIn profile scraping

---

## 🐛 Troubleshooting

### Firebase Errors
- **Error:** "Firebase: Error (auth/configuration-not-found)"
  - **Solution:** Check your `.env` file has all Firebase variables

### OpenAI Errors
- **Error:** "OpenAI API key not configured"
  - **Solution:** Add `VITE_OPENAI_API_KEY` to `.env`
  - **Note:** App will use simulated responses as fallback

### Resume Parsing Errors
- **Error:** "Resume parsing failed"
  - **Solution:** Check file format (PDF works best)
  - **Note:** App will use basic extraction as fallback

### Authentication Errors
- **Error:** "Firebase Auth not configured"
  - **Solution:** Enable Authentication in Firebase Console
  - **Note:** App works without auth, but data won't persist per user

---

## 💰 Cost Estimates

| Service | Free Tier | Paid Tier |
|---------|-----------|-----------|
| Firebase | 50K reads/day | $25/month |
| OpenAI GPT-3.5 | None | ~$0.002/1K tokens |
| Affinda | 5 resumes | $0.10/resume |
| Proxycurl | None | $0.02/profile |

**Estimated Monthly Cost:** $10-30 for moderate usage

---

## 🎯 Next Steps

1. **Install dependencies:** `npm install`
2. **Set up Firebase:** Follow Step 2 above
3. **Get OpenAI API key:** Follow Step 3 above
4. **Create `.env` file:** Copy from `.env.example`
5. **Run app:** `npm run dev`
6. **Test features:** Try chat, upload resume, etc.

---

## 📚 Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Affinda API Documentation](https://affinda.com/api-docs)
- [Proxycurl Documentation](https://nubela.co/proxycurl/docs)

---

**Need Help?** Check the error messages in browser console for specific issues!

