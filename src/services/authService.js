import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth'
import { auth, isFirebaseEnabled } from '../config/firebase'

export const login = async (email, password) => {
  if (!isFirebaseEnabled()) {
    return {
      user: null,
      error: 'Firebase is not configured. Please set up Firebase in your .env file.',
    }
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    return {
      user: userCredential.user,
      error: null,
    }
  } catch (error) {
    return {
      user: null,
      error: getErrorMessage(error.code),
    }
  }
}

export const signup = async (email, password, displayName) => {
  if (!isFirebaseEnabled()) {
    return {
      user: null,
      error: 'Firebase is not configured. Please set up Firebase in your .env file.',
    }
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    if (displayName) {
      await updateProfile(userCredential.user, { displayName })
    }
    return {
      user: userCredential.user,
      error: null,
    }
  } catch (error) {
    return {
      user: null,
      error: getErrorMessage(error.code),
    }
  }
}

export const logout = async () => {
  if (!isFirebaseEnabled()) {
    return { error: null } // No-op if Firebase not enabled
  }

  try {
    await signOut(auth)
    return { error: null }
  } catch (error) {
    return { error: getErrorMessage(error.code) }
  }
}

export const getCurrentUser = () => {
  if (!isFirebaseEnabled()) {
    return null
  }
  return auth.currentUser
}

export const onAuthChange = (callback) => {
  if (!isFirebaseEnabled()) {
    // Return a no-op unsubscribe function
    callback(null)
    return () => {}
  }
  return onAuthStateChanged(auth, callback)
}

const getErrorMessage = (errorCode) => {
  switch (errorCode) {
    case 'auth/user-not-found':
      return 'No user found with this email.'
    case 'auth/wrong-password':
      return 'Incorrect password.'
    case 'auth/email-already-in-use':
      return 'Email is already registered.'
    case 'auth/weak-password':
      return 'Password should be at least 6 characters.'
    case 'auth/invalid-email':
      return 'Invalid email address.'
    case 'auth/network-request-failed':
      return 'Network error. Please check your connection.'
    default:
      return 'An error occurred. Please try again.'
  }
}

