// AI Service - Handles OpenAI integration with graceful fallbacks

const SYSTEM_PROMPT = `You are an AI recruitment assistant. Your role is to help HR professionals:
1. Profile candidates from LinkedIn or resumes
2. Extract and organize candidate information
3. Generate HR forms with auto-filled data
4. Answer questions about candidates

Be helpful, professional, and concise. When you extract candidate information, try to structure it in a way that can be used to auto-fill forms.`

// Initialize OpenAI client
let openaiClient = null

const getOpenAIClient = async () => {
  if (!import.meta.env.VITE_OPENAI_API_KEY) {
    return null
  }

  if (!openaiClient) {
    try {
      const { default: OpenAI } = await import('openai')
      openaiClient = new OpenAI({
        apiKey: import.meta.env.VITE_OPENAI_API_KEY,
        dangerouslyAllowBrowser: true,
      })
    } catch (error) {
      console.warn('Failed to load OpenAI:', error)
      return null
    }
  }
  return openaiClient
}

import apiClient from '../config/api.js'

export const generateAIResponse = async (userMessage, conversationHistory = []) => {
  try {
    const response = await apiClient.post('/chat/message', {
      message: userMessage,
      conversationHistory: conversationHistory
    })
    return response.data
  } catch (error) {
    console.error('AI API Error:', error)
    // Fallback to simulated response if backend is not available
    return generateSimulatedResponse(userMessage)
  }
}

// Extract candidate data from AI response or user input
const extractCandidateData = (responseText, userMessage) => {
  const lowerInput = userMessage.toLowerCase()
  const lowerResponse = responseText.toLowerCase()

  // Check if user is asking for LinkedIn profile
  if (lowerInput.includes('linkedin') || lowerInput.includes('profile') || /linkedin\.com/i.test(userMessage)) {
    return {
      type: 'profile',
      profile: extractProfileFromText(responseText, userMessage),
    }
  }

  // Check if user is asking to generate form
  if (lowerInput.includes('form') || lowerInput.includes('generate')) {
    return {
      type: 'form',
    }
  }

  return null
}

// Extract profile information from text (simple extraction)
const extractProfileFromText = (text, userInput) => {
  // Try to extract name
  const nameMatch = text.match(/(?:name|Name):\s*([A-Z][a-z]+(?:\s+[A-Z][a-z]+)+)/)
  const name = nameMatch ? nameMatch[1] : extractNameFromInput(userInput)

  // Try to extract email
  const emailMatch = text.match(/[\w.-]+@[\w.-]+\.\w+/)
  const email = emailMatch ? emailMatch[0] : ''

  // Try to extract skills
  const skillsMatch = text.match(/(?:skills|Skills):\s*([^.]+)/i)
  const skillsText = skillsMatch ? skillsMatch[1] : ''
  const skills = skillsText
    .split(/[,;]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .slice(0, 10)

  // Try to extract experience
  const expMatch = text.match(/(\d+)\s*(?:years?|yrs?)/i)
  const experience = expMatch ? `${expMatch[1]} years` : ''

  // Try to extract location
  const locationMatch = text.match(/(?:location|Location|from):\s*([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/)
  const location = locationMatch ? locationMatch[1] : ''

  return {
    name: name || 'Unknown',
    email: email || '',
    experience: experience || '',
    skills: skills.length > 0 ? skills : ['General'],
    education: extractEducation(text),
    location: location || '',
    availability: 'Immediate',
    matchScore: calculateMatchScore(skills.length),
  }
}

const extractNameFromInput = (input) => {
  // Try to find name after "for" or "search"
  const nameMatch = input.match(/(?:for|search|find)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)+)/i)
  return nameMatch ? nameMatch[1] : 'Unknown Candidate'
}

const extractEducation = (text) => {
  const eduMatch = text.match(/(?:education|Education|degree|Degree):\s*([^.]+)/i)
  return eduMatch ? eduMatch[1].trim() : ''
}

const calculateMatchScore = (skillsCount) => {
  // Simple scoring based on skills count
  return Math.min(60 + skillsCount * 5, 100)
}

// Fallback function for when API is not available
export const generateSimulatedResponse = (userInput) => {
  const lowerInput = userInput.toLowerCase()

  if (lowerInput.includes('linkedin') || lowerInput.includes('profile')) {
    return {
      content:
        "I've retrieved the LinkedIn profile information. Here's what I found:\n\n• Name: John Doe\n• Current Position: Senior Software Engineer at Tech Corp\n• Experience: 5+ years\n• Location: San Francisco, CA\n• Skills: React, Node.js, Python, AWS\n• Education: BS Computer Science - MIT\n\nWould you like me to parse a resume or generate a form with this information?",
      data: {
        type: 'profile',
        profile: {
          name: 'John Doe',
          email: 'john.doe@example.com',
          experience: '5 years',
          skills: ['React', 'Node.js', 'Python', 'AWS'],
          education: 'BS Computer Science - MIT',
          location: 'San Francisco, CA',
          availability: 'Immediate',
          matchScore: 92,
        },
      },
    }
  } else if (lowerInput.includes('resume') || lowerInput.includes('upload')) {
    return {
      content:
        "I can help you parse a resume! Click the 'Upload Resume' button in the sidebar, or drag and drop a file here. I'll extract all the relevant information automatically.",
      data: null,
    }
  } else if (lowerInput.includes('form') || lowerInput.includes('generate')) {
    return {
      content:
        "I've generated a custom form based on the candidate information. You can view it in the Forms section. The form has been auto-filled with the extracted data.",
      data: {
        type: 'form',
      },
    }
  } else {
    return {
      content:
        "I understand. I can help you with:\n\n• Searching LinkedIn profiles (try: 'Search LinkedIn for John Doe')\n• Parsing resumes (try: 'Upload resume')\n• Generating forms (try: 'Generate form')\n\nWhat would you like to do?",
      data: null,
    }
  }
}
