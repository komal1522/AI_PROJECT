import express from 'express'
import { fetchLinkedInProfile, parseManualLinkedInInput } from '../services/linkedinService.js'
import { validateLinkedInInput } from '../middleware/validation.js'

const router = express.Router()

// Extract LinkedIn profile from URL
router.post('/extract', validateLinkedInInput, async (req, res) => {
  try {
    const { url, text } = req.body

    let profileData

    if (url) {
      // Extract from LinkedIn URL
      profileData = await fetchLinkedInProfile(url)
    } else {
      // Parse manual text input
      profileData = await parseManualLinkedInInput(text)
    }

    res.json({
      success: true,
      data: profileData
    })
  } catch (error) {
    console.error('LinkedIn extraction error:', error)
    res.status(500).json({
      error: error.message || 'Failed to extract LinkedIn profile',
      success: false
    })
  }
})

// Get LinkedIn profile by URL (GET method)
router.get('/extract', async (req, res) => {
  try {
    const { url } = req.query

    if (!url) {
      return res.status(400).json({ 
        error: 'Please provide a LinkedIn URL as query parameter' 
      })
    }

    const profileData = await fetchLinkedInProfile(url)

    res.json({
      success: true,
      data: profileData
    })
  } catch (error) {
    console.error('LinkedIn extraction error:', error)
    res.status(500).json({
      error: error.message || 'Failed to extract LinkedIn profile',
      success: false
    })
  }
})

export default router

