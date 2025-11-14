import { createContext, useContext, useState, useEffect } from 'react'
import { getCandidates, saveCandidate, updateCandidate as updateCandidateDB, deleteCandidate as deleteCandidateDB } from '../services/candidateService'
import { getCurrentUser } from '../services/authService'

const CandidateContext = createContext()

export const useCandidate = () => {
  const context = useContext(CandidateContext)
  if (!context) {
    throw new Error('useCandidate must be used within CandidateProvider')
  }
  return context
}

export const CandidateProvider = ({ children }) => {
  const [candidates, setCandidates] = useState([])
  const [currentCandidate, setCurrentCandidate] = useState(null)
  const [formData, setFormData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Load candidates from Firebase on mount
  useEffect(() => {
    loadCandidates()
  }, [])

  const loadCandidates = async () => {
    try {
      setLoading(true)
      const user = getCurrentUser()
      const userId = user?.uid || null
      const candidatesData = await getCandidates(userId)
      setCandidates(candidatesData)
      setError(null)
    } catch (err) {
      // Firebase not configured is expected in demo mode - don't log as error
      if (err.message.includes('Firebase is not configured') || err.isDemoMode) {
        // Load from localStorage if available
        try {
          const savedCandidates = localStorage.getItem('candidates')
          if (savedCandidates) {
            setCandidates(JSON.parse(savedCandidates))
          } else {
            setCandidates([])
          }
        } catch {
          setCandidates([])
        }
        setError(null)
      } else {
        console.error('Error loading candidates:', err)
        setError(err.message)
        setCandidates([])
      }
    } finally {
      setLoading(false)
    }
  }

  const addCandidate = async (candidate) => {
    try {
      const user = getCurrentUser()
      const userId = user?.uid || null
      
      // Try to save to Firebase
      try {
        const newCandidate = await saveCandidate(candidate, userId)
        setCandidates(prev => [newCandidate, ...prev])
        return newCandidate
      } catch (err) {
        // Fallback to local state if Firebase not configured
        if (err.message.includes('Firebase is not configured') || err.isDemoMode) {
          // Silent fallback - this is expected in demo mode
          const newCandidate = {
            ...candidate,
            id: Date.now(),
            dateAdded: new Date(),
            status: 'Active'
          }
          const updatedCandidates = [newCandidate, ...candidates]
          setCandidates(updatedCandidates)
          // Save to localStorage as backup
          try {
            localStorage.setItem('candidates', JSON.stringify(updatedCandidates))
          } catch (e) {
            // localStorage might be disabled
          }
          return newCandidate
        } else {
          // Real error - log it
          console.error('Error saving candidate:', err)
          throw err
        }
      }
    } catch (error) {
      console.error('Error adding candidate:', error)
      throw error
    }
  }

  const updateCandidate = async (id, updates) => {
    try {
      // Try to update in Firebase
      try {
        await updateCandidateDB(id, updates)
        setCandidates(prev =>
          prev.map(candidate =>
            candidate.id === id ? { ...candidate, ...updates } : candidate
          )
        )
      } catch (err) {
        // Fallback to local state
        console.warn('Firebase not configured, using local update:', err)
        setCandidates(prev =>
          prev.map(candidate =>
            candidate.id === id ? { ...candidate, ...updates } : candidate
          )
        )
        localStorage.setItem('candidates', JSON.stringify(candidates))
      }
    } catch (error) {
      console.error('Error updating candidate:', error)
      throw error
    }
  }

  const deleteCandidate = async (id) => {
    try {
      // Try to delete from Firebase
      try {
        await deleteCandidateDB(id)
        setCandidates(prev => prev.filter(candidate => candidate.id !== id))
      } catch (err) {
        // Fallback to local state
        console.warn('Firebase not configured, using local delete:', err)
        setCandidates(prev => prev.filter(candidate => candidate.id !== id))
        localStorage.setItem('candidates', JSON.stringify(candidates.filter(c => c.id !== id)))
      }
    } catch (error) {
      console.error('Error deleting candidate:', error)
      throw error
    }
  }

  const setCurrentCandidateData = (data) => {
    setCurrentCandidate(data)
  }

  const setFormDataState = (data) => {
    setFormData(data)
  }

  return (
    <CandidateContext.Provider
      value={{
        candidates,
        currentCandidate,
        formData,
        loading,
        error,
        addCandidate,
        updateCandidate,
        deleteCandidate,
        setCurrentCandidateData,
        setFormDataState,
        loadCandidates,
      }}
    >
      {children}
    </CandidateContext.Provider>
  )
}

