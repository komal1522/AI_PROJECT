import admin from 'firebase-admin'
import jwt from 'jsonwebtoken'

// Simple JWT secret (in production, use environment variable)
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production'

// Initialize Firebase Admin if available
let auth = null
let initialized = false

const initializeFirebase = () => {
  if (initialized) return

  try {
    if (process.env.FIREBASE_SERVICE_ACCOUNT) {
      const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
      if (!admin.apps.length) {
        admin.initializeApp({
          credential: admin.credential.cert(serviceAccount),
        })
      }
      auth = admin.auth()
      initialized = true
      console.log('✅ Firebase Auth initialized')
    } else {
      console.warn('⚠️ Firebase Auth not configured. Using simple JWT auth.')
    }
  } catch (error) {
    console.warn('⚠️ Firebase Auth initialization failed:', error.message)
  }
}

initializeFirebase()

// In-memory user storage (fallback)
const inMemoryUsers = new Map()

// Sign up
export const signup = async (email, password, name) => {
  if (auth) {
    try {
      const userRecord = await auth.createUser({
        email,
        password,
        displayName: name,
      })
      
      const token = jwt.sign(
        { userId: userRecord.uid, email },
        JWT_SECRET,
        { expiresIn: '7d' }
      )

      return {
        user: {
          id: userRecord.uid,
          email: userRecord.email,
          name: userRecord.displayName,
        },
        token,
      }
    } catch (error) {
      console.error('Firebase signup error:', error)
      throw new Error(error.message || 'Failed to create user')
    }
  } else {
    // Simple in-memory auth
    if (inMemoryUsers.has(email)) {
      throw new Error('User already exists')
    }

    const userId = `user_${Date.now()}`
    const user = {
      id: userId,
      email,
      name: name || email,
      password, // In production, hash this!
    }

    inMemoryUsers.set(email, user)

    const token = jwt.sign(
      { userId, email },
      JWT_SECRET,
      { expiresIn: '7d' }
    )

    return {
      user: {
        id: userId,
        email,
        name: user.name,
      },
      token,
    }
  }
}

// Login
export const login = async (email, password) => {
  if (auth) {
    try {
      // Firebase Admin doesn't have a direct login method
      // You would need to use Firebase Client SDK for this
      // For now, we'll use a workaround with custom tokens
      const userRecord = await auth.getUserByEmail(email)
      
      const token = jwt.sign(
        { userId: userRecord.uid, email },
        JWT_SECRET,
        { expiresIn: '7d' }
      )

      return {
        user: {
          id: userRecord.uid,
          email: userRecord.email,
          name: userRecord.displayName,
        },
        token,
      }
    } catch (error) {
      console.error('Firebase login error:', error)
      throw new Error('Invalid credentials')
    }
  } else {
    // Simple in-memory auth
    const user = inMemoryUsers.get(email)
    if (!user || user.password !== password) {
      throw new Error('Invalid credentials')
    }

    const token = jwt.sign(
      { userId: user.id, email },
      JWT_SECRET,
      { expiresIn: '7d' }
    )

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
      token,
    }
  }
}

// Get current user
export const getCurrentUser = async (userId) => {
  if (auth) {
    try {
      const userRecord = await auth.getUser(userId)
      return {
        id: userRecord.uid,
        email: userRecord.email,
        name: userRecord.displayName,
      }
    } catch (error) {
      console.error('Firebase get user error:', error)
      throw error
    }
  } else {
    // In-memory storage
    const user = Array.from(inMemoryUsers.values()).find(u => u.id === userId)
    if (!user) throw new Error('User not found')
    return {
      id: user.id,
      email: user.email,
      name: user.name,
    }
  }
}

// Verify JWT token middleware
export const verifyToken = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1] || req.headers['x-auth-token']
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided', success: false })
    }

    const decoded = jwt.verify(token, JWT_SECRET)
    req.userId = decoded.userId
    req.userEmail = decoded.email
    next()
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token', success: false })
  }
}

