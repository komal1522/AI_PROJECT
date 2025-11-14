import pdfParse from 'pdf-parse'
import mammoth from 'mammoth'
import { extractWithAI, extractWithAffinda } from './resumeParsers.js'

// Parse resume file
export const parseResume = async (file) => {
  try {
    let text = ''

    // Extract text based on file type
    if (file.mimetype === 'application/pdf') {
      const pdfData = await pdfParse(file.buffer)
      text = pdfData.text
    } else if (file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || 
               file.mimetype === 'application/msword') {
      const result = await mammoth.extractRawText({ buffer: file.buffer })
      text = result.value
    } else if (file.mimetype === 'text/plain') {
      text = file.buffer.toString('utf-8')
    } else {
      throw new Error('Unsupported file type')
    }

    if (!text || text.trim().length === 0) {
      throw new Error('Could not extract text from resume')
    }

    // Try Affinda API first if available
    if (process.env.AFFINDA_API_KEY) {
      try {
        return await extractWithAffinda(file.buffer, file.mimetype)
      } catch (error) {
        console.warn('Affinda API failed, falling back to AI extraction:', error.message)
      }
    }

    // Fallback to AI extraction
    if (process.env.OPENAI_API_KEY) {
      return await extractWithAI(text)
    }

    // Final fallback: Basic regex extraction
    return extractBasic(text)
  } catch (error) {
    console.error('Resume parsing error:', error)
    throw new Error(`Failed to parse resume: ${error.message}`)
  }
}

// Basic extraction using regex (fallback)
const extractBasic = (text) => {
  // Extract name (usually first line or after "Name:")
  const nameMatch = text.match(/(?:^|\n)\s*([A-Z][a-z]+(?:\s+[A-Z][a-z]+)+)/m)
  const name = nameMatch ? nameMatch[1].trim() : 'Candidate'

  // Extract email
  const emailMatch = text.match(/[\w.-]+@[\w.-]+\.\w+/)
  const email = emailMatch ? emailMatch[0] : ''

  // Extract phone
  const phoneMatch = text.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/)
  const phone = phoneMatch ? phoneMatch[0] : ''

  // Extract skills (common tech skills)
  const skillKeywords = [
    'JavaScript', 'Python', 'Java', 'React', 'Node.js', 'SQL', 'AWS', 'Docker',
    'Kubernetes', 'Git', 'HTML', 'CSS', 'TypeScript', 'Angular', 'Vue', 'MongoDB',
    'PostgreSQL', 'Redis', 'GraphQL', 'REST', 'API', 'Microservices', 'CI/CD'
  ]
  const skills = skillKeywords.filter(skill => 
    new RegExp(skill, 'i').test(text)
  )

  // Extract experience (look for years)
  const expMatch = text.match(/(\d+)\+?\s*(?:years?|yrs?|year\s+of\s+experience)/i)
  const experience = expMatch ? `${expMatch[1]} years` : 'Not specified'

  // Extract education
  const eduKeywords = ['Bachelor', 'Master', 'PhD', 'Degree', 'University', 'College']
  const eduMatch = text.match(new RegExp(`(${eduKeywords.join('|')}[^\\n]{0,100})`, 'i'))
  const education = eduMatch ? eduMatch[0].trim() : 'Not specified'

  // Extract location
  const locationMatch = text.match(/(?:location|address|based in)[:\s]+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i)
  const location = locationMatch ? locationMatch[1] : 'Not specified'

  return {
    name,
    email,
    phone,
    experience,
    skills: skills.length > 0 ? skills : ['General'],
    education,
    location,
    availability: 'Immediate',
    matchScore: Math.min(60 + skills.length * 5, 100),
  }
}

