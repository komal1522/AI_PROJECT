# 🔐 How to Login to the Application

## Quick Login Steps

### Step 1: Click the Login Button
- Look for the **"Login"** button in the top-right corner of the navigation bar
- Click it to open the login modal

### Step 2: Enter Your Credentials
- **Email**: Enter your registered email address
- **Password**: Enter your password
- Click the **"Login"** button

### Step 3: Success!
- If login is successful, the modal will close automatically
- You'll see your profile information in the top-right corner
- You can now access all features of the application

---

## First Time? Create an Account

If you don't have an account yet:

1. Click the **"Login"** button
2. In the modal, click **"Sign up"** at the bottom
3. Fill in the form:
   - **Full Name**: Your name
   - **Email**: Your email address
   - **Password**: At least 6 characters
4. Click **"Sign Up"**
5. You'll be automatically logged in after signup

---

## ⚠️ Important: Firebase Setup Required

**The login feature requires Firebase Authentication to be configured.**

### If You See This Error:
```
Firebase is not configured. Please set up Firebase in your .env file.
```

### Solution: Set Up Firebase

1. **Create a Firebase Project** (if you haven't already):
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Add Project"
   - Follow the setup wizard

2. **Enable Authentication**:
   - In Firebase Console, go to **Authentication** → **Sign-in method**
   - Enable **Email/Password** authentication

3. **Get Your Firebase Config**:
   - Go to **Project Settings** → **General** tab
   - Scroll down to "Your apps" section
   - Click the web icon (`</>`) to add a web app
   - Copy the Firebase configuration object

4. **Add to `.env` File**:
   Create or update the `.env` file in the root directory:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key_here
   VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

5. **Restart the Development Server**:
   ```bash
   # Stop the current server (Ctrl+C)
   # Then restart:
   npm run dev
   ```

---

## Demo Mode (Without Firebase)

If Firebase is **not configured**, the app runs in **demo mode**:
- ✅ You can use all features
- ✅ Data is stored temporarily in browser storage
- ❌ Login/Signup won't work (Firebase required)
- ❌ Data won't persist across sessions

**Note**: For full authentication functionality, Firebase setup is required.

---

## Troubleshooting

### "No user found with this email"
- Make sure you've created an account first (use "Sign up")
- Check that you're using the correct email address

### "Incorrect password"
- Double-check your password
- Use "Forgot Password" if available (requires Firebase setup)

### "Email is already registered"
- This email is already in use
- Try logging in instead of signing up

### Modal Not Appearing
- Make sure you clicked the "Login" button
- Check browser console for errors
- Refresh the page and try again

---

## Profile Dropdown

After logging in:
- Click on your **profile avatar/name** in the top-right
- A dropdown menu will appear showing:
  - Your profile information
  - Settings option
  - Logout option

---

## Need Help?

1. Check the browser console for error messages
2. Verify Firebase configuration in `.env` file
3. Make sure the development server is running
4. See `FIREBASE_SETUP.md` for detailed Firebase setup instructions

---

## Quick Reference

| Action | Steps |
|--------|-------|
| **Login** | Click Login → Enter email/password → Click Login |
| **Sign Up** | Click Login → Click "Sign up" → Fill form → Click Sign Up |
| **Logout** | Click profile → Click Logout |
| **View Profile** | Click profile avatar/name in top-right |

---

**Happy Logging In! 🎉**

