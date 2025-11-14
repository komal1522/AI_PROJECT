// Input validation middleware

export const validateLinkedInInput = (req, res, next) => {
  const { url, text } = req.body

  if (!url && !text) {
    return res.status(400).json({
      error: 'Please provide either a LinkedIn URL or profile text',
      success: false
    })
  }

  if (url && !isValidLinkedInUrl(url)) {
    return res.status(400).json({
      error: 'Invalid LinkedIn URL format',
      success: false
    })
  }

  if (text && text.length > 10000) {
    return res.status(400).json({
      error: 'Text input is too long (max 10000 characters)',
      success: false
    })
  }

  next()
}

export const validateChatInput = (req, res, next) => {
  const { message } = req.body

  if (!message || typeof message !== 'string') {
    return res.status(400).json({
      error: 'Message is required and must be a string',
      success: false
    })
  }

  if (message.length > 5000) {
    return res.status(400).json({
      error: 'Message is too long (max 5000 characters)',
      success: false
    })
  }

  next()
}

export const validateCandidateInput = (req, res, next) => {
  const { name, email } = req.body

  if (req.method === 'POST' && !name) {
    return res.status(400).json({
      error: 'Candidate name is required',
      success: false
    })
  }

  if (email && !isValidEmail(email)) {
    return res.status(400).json({
      error: 'Invalid email format',
      success: false
    })
  }

  next()
}

// Helper functions
const isValidLinkedInUrl = (url) => {
  try {
    const urlObj = new URL(url)
    return urlObj.hostname.includes('linkedin.com')
  } catch {
    return false
  }
}

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

