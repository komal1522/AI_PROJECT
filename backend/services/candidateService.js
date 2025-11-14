import admin from 'firebase-admin'

// Initialize Firebase Admin if credentials are available
let db = null
let initialized = false

const initializeFirebase = () => {
  if (initialized) return

  try {
    if (process.env.FIREBASE_SERVICE_ACCOUNT) {
      const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      })
      db = admin.firestore()
      initialized = true
      console.log('✅ Firebase Admin initialized')
    } else {
      console.warn('⚠️ Firebase not configured. Using in-memory storage.')
    }
  } catch (error) {
    console.warn('⚠️ Firebase initialization failed:', error.message)
  }
}

initializeFirebase()

// In-memory storage fallback
const inMemoryStorage = new Map()
let nextId = 1

// Save candidate
export const saveCandidate = async (candidateData) => {
  const candidate = {
    ...candidateData,
    id: candidateData.id || `candidate_${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  if (db) {
    try {
      const docRef = await db.collection('candidates').add(candidate)
      return { ...candidate, id: docRef.id }
    } catch (error) {
      console.error('Firebase save error:', error)
      throw error
    }
  } else {
    // In-memory storage
    const id = `mem_${nextId++}`
    inMemoryStorage.set(id, { ...candidate, id })
    return { ...candidate, id }
  }
}

// Get all candidates
export const getCandidates = async ({ search, sortBy, filterBy } = {}) => {
  let candidates = []

  if (db) {
    try {
      const snapshot = await db.collection('candidates').get()
      candidates = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    } catch (error) {
      console.error('Firebase get error:', error)
      throw error
    }
  } else {
    // In-memory storage
    candidates = Array.from(inMemoryStorage.values())
  }

  // Apply search filter
  if (search) {
    const searchLower = search.toLowerCase()
    candidates = candidates.filter(c => 
      c.name?.toLowerCase().includes(searchLower) ||
      c.email?.toLowerCase().includes(searchLower) ||
      c.skills?.some(s => s.toLowerCase().includes(searchLower))
    )
  }

  // Apply filters
  if (filterBy) {
    const filters = filterBy.split(',')
    filters.forEach(filter => {
      const [key, value] = filter.split(':')
      if (key && value) {
        candidates = candidates.filter(c => {
          if (key === 'skills') {
            return c.skills?.some(s => s.toLowerCase().includes(value.toLowerCase()))
          }
          return c[key]?.toString().toLowerCase() === value.toLowerCase()
        })
      }
    })
  }

  // Apply sorting
  if (sortBy) {
    const [field, order] = sortBy.split(':')
    candidates.sort((a, b) => {
      const aVal = a[field] || ''
      const bVal = b[field] || ''
      const comparison = aVal > bVal ? 1 : aVal < bVal ? -1 : 0
      return order === 'desc' ? -comparison : comparison
    })
  }

  return candidates
}

// Get candidate by ID
export const getCandidateById = async (id) => {
  if (db) {
    try {
      const doc = await db.collection('candidates').doc(id).get()
      if (!doc.exists) return null
      return { id: doc.id, ...doc.data() }
    } catch (error) {
      console.error('Firebase get error:', error)
      throw error
    }
  } else {
    // In-memory storage
    return inMemoryStorage.get(id) || null
  }
}

// Update candidate
export const updateCandidate = async (id, candidateData) => {
  const updateData = {
    ...candidateData,
    updatedAt: new Date().toISOString(),
  }

  if (db) {
    try {
      await db.collection('candidates').doc(id).update(updateData)
      return await getCandidateById(id)
    } catch (error) {
      console.error('Firebase update error:', error)
      throw error
    }
  } else {
    // In-memory storage
    const existing = inMemoryStorage.get(id)
    if (!existing) return null
    const updated = { ...existing, ...updateData }
    inMemoryStorage.set(id, updated)
    return updated
  }
}

// Delete candidate
export const deleteCandidate = async (id) => {
  if (db) {
    try {
      await db.collection('candidates').doc(id).delete()
      return true
    } catch (error) {
      console.error('Firebase delete error:', error)
      throw error
    }
  } else {
    // In-memory storage
    return inMemoryStorage.delete(id)
  }
}

