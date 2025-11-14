import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  Timestamp,
} from 'firebase/firestore'
import { db, isFirebaseEnabled } from '../config/firebase'

// Convert Firestore timestamp to Date
const convertTimestamp = (data) => {
  if (!data) return null
  const converted = { ...data }
  if (converted.dateAdded && converted.dateAdded.toDate) {
    converted.dateAdded = converted.dateAdded.toDate()
  }
  if (converted.createdAt && converted.createdAt.toDate) {
    converted.createdAt = converted.createdAt.toDate()
  }
  return converted
}

export const saveCandidate = async (candidate, userId) => {
  if (!isFirebaseEnabled()) {
    const error = new Error('Firebase is not configured')
    error.isDemoMode = true // Flag to identify demo mode
    throw error
  }

  try {
    const candidateData = {
      ...candidate,
      userId: userId || 'anonymous',
      createdAt: Timestamp.now(),
      dateAdded: Timestamp.now(),
      status: candidate.status || 'Active',
    }
    
    const docRef = await addDoc(collection(db, 'candidates'), candidateData)
    return {
      id: docRef.id,
      ...candidateData,
      dateAdded: new Date(),
      createdAt: new Date(),
    }
  } catch (error) {
    console.error('Error saving candidate:', error)
    throw error
  }
}

export const getCandidates = async (userId = null) => {
  if (!isFirebaseEnabled()) {
    const error = new Error('Firebase is not configured')
    error.isDemoMode = true // Flag to identify demo mode
    throw error
  }

  try {
    let q = query(collection(db, 'candidates'), orderBy('dateAdded', 'desc'))
    
    if (userId) {
      q = query(
        collection(db, 'candidates'),
        where('userId', '==', userId),
        orderBy('dateAdded', 'desc')
      )
    }
    
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...convertTimestamp(doc.data()),
    }))
  } catch (error) {
    console.error('Error fetching candidates:', error)
    throw error
  }
}

export const getCandidate = async (id) => {
  try {
    const docRef = doc(db, 'candidates', id)
    const docSnap = await getDoc(docRef)
    
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...convertTimestamp(docSnap.data()),
      }
    }
    return null
  } catch (error) {
    console.error('Error fetching candidate:', error)
    throw error
  }
}

export const updateCandidate = async (id, updates) => {
  try {
    const candidateRef = doc(db, 'candidates', id)
    await updateDoc(candidateRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    })
    return { success: true }
  } catch (error) {
    console.error('Error updating candidate:', error)
    throw error
  }
}

export const deleteCandidate = async (id) => {
  try {
    await deleteDoc(doc(db, 'candidates', id))
    return { success: true }
  } catch (error) {
    console.error('Error deleting candidate:', error)
    throw error
  }
}

export const searchCandidates = async (searchTerm, userId = null) => {
  try {
    const candidates = await getCandidates(userId)
    const term = searchTerm.toLowerCase()
    
    return candidates.filter((candidate) => {
      return (
        candidate.name?.toLowerCase().includes(term) ||
        candidate.email?.toLowerCase().includes(term) ||
        candidate.location?.toLowerCase().includes(term) ||
        candidate.skills?.some((skill) => skill.toLowerCase().includes(term))
      )
    })
  } catch (error) {
    console.error('Error searching candidates:', error)
    throw error
  }
}

