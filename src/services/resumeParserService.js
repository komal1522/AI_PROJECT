import apiClient from '../config/api.js'

// Parse resume using backend API
export const parseResume = async (file) => {
  try {
    const response = await apiClient.upload('/resume/parse', file)
    return response.data
  } catch (error) {
    console.error('Resume parsing error:', error)
    throw error
  }
}

// Parse using Affinda API (Professional resume parser)
const parseWithAffinda = async (file) => {
  const formData = new FormData()
  formData.append('file', file)

  try {
    const response = await axios.post('https://api.affinda.com/v2/resumes', formData, {
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_AFFINDA_API_KEY}`,
        'Content-Type': 'multipart/form-data',
      },
    })

    const data = response.data.data

    return {
      name: data.name?.raw || extractNameFromText(data.rawText) || 'Unknown',
      email: data.emails?.[0] || extractEmailFromText(data.rawText) || '',
      phone: data.phoneNumbers?.[0] || extractPhoneFromText(data.rawText) || '',
      experience: extractExperience(data),
      skills: data.skills?.map((s) => s.name) || [],
      education: extractEducation(data),
      location: data.location?.raw || '',
      matchScore: calculateMatchScore(data.skills?.length || 0),
    }
  } catch (error) {
    console.error('Affinda API error:', error)
    throw error
  }
}

// Parse using OpenAI (AI-powered extraction)
const parseWithAI = async (file) => {
  try {
    // For browser compatibility, we'll use FileReader to read file as text
    // Note: This works best for text-based PDFs or DOC files
    const text = await readFileAsText(file)

    // Use OpenAI to extract structured data
    if (import.meta.env.VITE_OPENAI_API_KEY) {
      const { default: OpenAI } = await import('openai')
      const openai = new OpenAI({
        apiKey: import.meta.env.VITE_OPENAI_API_KEY,
        dangerouslyAllowBrowser: true,
      })

      const prompt = `Extract candidate information from this resume text and return ONLY valid JSON:

{
  "name": "full name",
  "email": "email address",
  "phone": "phone number",
  "experience": "years of experience or summary",
  "skills": ["skill1", "skill2", ...],
  "education": "education summary",
  "location": "city, state or country"
}

Resume text:
${text.substring(0, 3000)}`

      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' },
        temperature: 0.3,
      })

      const extracted = JSON.parse(completion.choices[0].message.content)
      
      return {
        ...extracted,
        matchScore: calculateMatchScore(extracted.skills?.length || 0),
      }
    } else {
      // Fallback to basic extraction
      return parseBasic(file)
    }
  } catch (error) {
    console.error('AI parsing error:', error)
    return parseBasic(file)
  }
}

// Basic parsing using regex (fallback)
const parseBasic = async (file) => {
  const text = await readFileAsText(file)

  return {
    name: extractNameFromText(text) || 'Unknown',
    email: extractEmailFromText(text) || '',
    phone: extractPhoneFromText(text) || '',
    experience: extractExperienceFromText(text),
    skills: extractSkillsFromText(text),
    education: extractEducationFromText(text),
    location: extractLocationFromText(text) || '',
    matchScore: 75,
  }
}

// Read file as text (browser-compatible)
const readFileAsText = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      // Try to extract text from the file
      // For PDFs, this may not work perfectly, but it's a fallback
      const text = e.target.result || ''
      resolve(text)
    }
    reader.onerror = (e) => {
      console.warn('File reading error:', e)
      resolve('') // Return empty string on error
    }
    
    // Try reading as text first
    if (file.type === 'text/plain' || file.type.includes('text')) {
      reader.readAsText(file)
    } else {
      // For binary files, try reading as data URL and extract text
      reader.readAsDataURL(file)
    }
  })
}

// Helper functions for text extraction
const extractNameFromText = (text) => {
  if (!text) return null
  // Look for name patterns (usually at the beginning)
  const lines = text.split('\n').slice(0, 5)
  for (const line of lines) {
    const nameMatch = line.match(/^([A-Z][a-z]+(?:\s+[A-Z][a-z]+)+)$/)
    if (nameMatch && nameMatch[1].split(' ').length <= 4) {
      return nameMatch[1]
    }
  }
  return null
}

const extractEmailFromText = (text) => {
  if (!text) return ''
  const emailMatch = text.match(/[\w.-]+@[\w.-]+\.\w+/)
  return emailMatch ? emailMatch[0] : ''
}

const extractPhoneFromText = (text) => {
  if (!text) return ''
  const phoneMatch = text.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/)
  return phoneMatch ? phoneMatch[0] : ''
}

const extractExperienceFromText = (text) => {
  if (!text) return 'Experience not specified'
  const expMatch = text.match(/(\d+)\s*(?:years?|yrs?)\s*(?:of\s*)?experience/i)
  if (expMatch) {
    return `${expMatch[1]} years`
  }
  return 'Experience not specified'
}

const extractSkillsFromText = (text) => {
  if (!text) return ['General Skills']
  
  // Common tech skills
  const commonSkills = [
    'React', 'Vue', 'Angular', 'JavaScript', 'TypeScript', 'Node.js', 'Python',
    'Java', 'C++', 'C#', 'PHP', 'Ruby', 'Go', 'Rust', 'Swift', 'Kotlin',
    'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Git', 'MongoDB',
    'PostgreSQL', 'MySQL', 'Redis', 'GraphQL', 'REST', 'API',
  ]

  const foundSkills = []
  const lowerText = text.toLowerCase()

  for (const skill of commonSkills) {
    if (lowerText.includes(skill.toLowerCase())) {
      foundSkills.push(skill)
    }
  }

  return foundSkills.length > 0 ? foundSkills.slice(0, 10) : ['General Skills']
}

const extractEducationFromText = (text) => {
  if (!text) return 'Education not specified'
  const eduMatch = text.match(/(?:education|degree|university|college)[:\s]+([^.]+)/i)
  return eduMatch ? eduMatch[1].trim() : 'Education not specified'
}

const extractLocationFromText = (text) => {
  if (!text) return ''
  const locationMatch = text.match(/(?:location|address|city)[:\s]+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i)
  return locationMatch ? locationMatch[1] : ''
}

// Extract experience from Affinda data
const extractExperience = (data) => {
  if (data.workExperience && data.workExperience.length > 0) {
    const totalYears = data.workExperience.reduce((total, exp) => {
      const start = exp.dates?.startDate
      const end = exp.dates?.endDate || new Date()
      if (start) {
        const years = (new Date(end) - new Date(start)) / (1000 * 60 * 60 * 24 * 365)
        return total + Math.max(0, years)
      }
      return total
    }, 0)
    return `${Math.round(totalYears)} years`
  }
  return 'Experience not specified'
}

// Extract education from Affinda data
const extractEducation = (data) => {
  if (data.education && data.education.length > 0) {
    const edu = data.education[0]
    return `${edu.degree || ''} ${edu.organization || ''}`.trim()
  }
  return 'Education not specified'
}

const calculateMatchScore = (skillsCount) => {
  return Math.min(60 + skillsCount * 5, 100)
}
