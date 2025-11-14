import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
import { getStorage } from 'firebase/storage'

// Check if Firebase is configured
const isFirebaseConfigured = () => {
  return !!(
    import.meta.env.VITE_FIREBASE_API_KEY &&
    import.meta.env.VITE_FIREBASE_API_KEY !== 'your_firebase_api_key' &&
    import.meta.env.VITE_FIREBASE_PROJECT_ID &&
    import.meta.env.VITE_FIREBASE_PROJECT_ID !== 'your_project_id'
  )
}

let app = null
let db = null
let auth = null
let storage = null

if (isFirebaseConfigured()) {
  try {
    const firebaseConfig = {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
    }

    // Initialize Firebase
    app = initializeApp(firebaseConfig)

    // Initialize services
    db = getFirestore(app)
    auth = getAuth(app)
    storage = getStorage(app)
  } catch (error) {
    console.warn('Firebase initialization error:', error)
    console.warn('App will work in demo mode without Firebase')
  }
  } else {
    // Demo mode - Firebase not required
    console.info('ℹ️ Running in demo mode. Firebase not configured.')
    console.info('💡 To enable database persistence, add Firebase config to .env file')
  }

export { db, auth, storage }
export const isFirebaseEnabled = () => isFirebaseConfigured() && app !== null
export default app

