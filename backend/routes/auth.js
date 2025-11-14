import express from 'express'
import { verifyToken, login, signup, getCurrentUser } from '../services/authService.js'

const router = express.Router()

// Sign up
router.post('/signup', async (req, res) => {
  try {
    const { email, password, name } = req.body

    if (!email || !password) {
      return res.status(400).json({
        error: 'Email and password are required',
        success: false
      })
    }

    const result = await signup(email, password, name)
    res.status(201).json({
      success: true,
      data: result,
      message: 'User created successfully'
    })
  } catch (error) {
    console.error('Signup error:', error)
    res.status(500).json({
      error: error.message || 'Failed to create user',
      success: false
    })
  }
})

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        error: 'Email and password are required',
        success: false
      })
    }

    const result = await login(email, password)
    res.json({
      success: true,
      data: result,
      message: 'Login successful'
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(401).json({
      error: error.message || 'Invalid credentials',
      success: false
    })
  }
})

// Get current user
router.get('/me', verifyToken, async (req, res) => {
  try {
    const user = await getCurrentUser(req.userId)
    res.json({
      success: true,
      data: user
    })
  } catch (error) {
    console.error('Get user error:', error)
    res.status(500).json({
      error: error.message || 'Failed to get user',
      success: false
    })
  }
})

export default router

