import express from 'express'
import multer from 'multer'
import { parseResume } from '../services/resumeParserService.js'

const router = express.Router()

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ]
    
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('Invalid file type. Only PDF, DOC, DOCX, and TXT files are allowed.'), false)
    }
  }
})

// Parse resume file
router.post('/parse', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        error: 'Please upload a resume file',
        success: false
      })
    }

    const extractedData = await parseResume(req.file)

    res.json({
      success: true,
      data: extractedData
    })
  } catch (error) {
    console.error('Resume parsing error:', error)
    res.status(500).json({
      error: error.message || 'Failed to parse resume',
      success: false
    })
  }
})

// Parse resume from text
router.post('/parse-text', async (req, res) => {
  try {
    const { text } = req.body

    if (!text) {
      return res.status(400).json({ 
        error: 'Please provide resume text',
        success: false
      })
    }

    const extractedData = await parseResume({ 
      buffer: Buffer.from(text),
      mimetype: 'text/plain',
      originalname: 'resume.txt'
    })

    res.json({
      success: true,
      data: extractedData
    })
  } catch (error) {
    console.error('Resume parsing error:', error)
    res.status(500).json({
      error: error.message || 'Failed to parse resume',
      success: false
    })
  }
})

export default router

