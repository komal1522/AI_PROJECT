import express from 'express'
import { generateAIResponse } from '../services/aiService.js'
import { validateChatInput } from '../middleware/validation.js'

const router = express.Router()

// Generate AI chat response
router.post('/message', validateChatInput, async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body

    const response = await generateAIResponse(message, conversationHistory)

    res.json({
      success: true,
      data: response
    })
  } catch (error) {
    console.error('Chat error:', error)
    res.status(500).json({
      error: error.message || 'Failed to generate response',
      success: false
    })
  }
})

export default router

