import express from 'express'
import { 
  saveCandidate, 
  getCandidates, 
  getCandidateById, 
  updateCandidate, 
  deleteCandidate 
} from '../services/candidateService.js'
import { validateCandidateInput } from '../middleware/validation.js'

const router = express.Router()

// Get all candidates
router.get('/', async (req, res) => {
  try {
    const { search, sortBy, filterBy } = req.query
    const candidates = await getCandidates({ search, sortBy, filterBy })
    res.json({
      success: true,
      data: candidates,
      count: candidates.length
    })
  } catch (error) {
    console.error('Get candidates error:', error)
    res.status(500).json({
      error: error.message || 'Failed to fetch candidates',
      success: false
    })
  }
})

// Get candidate by ID
router.get('/:id', async (req, res) => {
  try {
    const candidate = await getCandidateById(req.params.id)
    if (!candidate) {
      return res.status(404).json({
        error: 'Candidate not found',
        success: false
      })
    }
    res.json({
      success: true,
      data: candidate
    })
  } catch (error) {
    console.error('Get candidate error:', error)
    res.status(500).json({
      error: error.message || 'Failed to fetch candidate',
      success: false
    })
  }
})

// Create new candidate
router.post('/', validateCandidateInput, async (req, res) => {
  try {
    const candidateData = req.body
    const savedCandidate = await saveCandidate(candidateData)
    res.status(201).json({
      success: true,
      data: savedCandidate,
      message: 'Candidate saved successfully'
    })
  } catch (error) {
    console.error('Save candidate error:', error)
    res.status(500).json({
      error: error.message || 'Failed to save candidate',
      success: false
    })
  }
})

// Update candidate
router.put('/:id', validateCandidateInput, async (req, res) => {
  try {
    const candidateData = req.body
    const updatedCandidate = await updateCandidate(req.params.id, candidateData)
    if (!updatedCandidate) {
      return res.status(404).json({
        error: 'Candidate not found',
        success: false
      })
    }
    res.json({
      success: true,
      data: updatedCandidate,
      message: 'Candidate updated successfully'
    })
  } catch (error) {
    console.error('Update candidate error:', error)
    res.status(500).json({
      error: error.message || 'Failed to update candidate',
      success: false
    })
  }
})

// Delete candidate
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await deleteCandidate(req.params.id)
    if (!deleted) {
      return res.status(404).json({
        error: 'Candidate not found',
        success: false
      })
    }
    res.json({
      success: true,
      message: 'Candidate deleted successfully'
    })
  } catch (error) {
    console.error('Delete candidate error:', error)
    res.status(500).json({
      error: error.message || 'Failed to delete candidate',
      success: false
    })
  }
})

export default router

