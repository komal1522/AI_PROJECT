const SYSTEM_PROMPT = `You are an AI recruitment assistant. Your role is to help HR professionals:
1. Profile candidates from LinkedIn or resumes
2. Extract and organize candidate information
3. Generate HR forms with auto-filled data
4. Answer questions about candidates

Be helpful, professional, and concise. When you extract candidate information, try to structure it in a way that can be used to auto-fill forms.`

// Generate AI chat response
export const generateAIResponse = async (userMessage, conversationHistory = []) => {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OpenAI API key not configured')
  }

  try {
    const { default: OpenAI } = await import('openai')
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...conversationHistory.map((msg) => ({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.content,
      })),
      { role: 'user', content: userMessage },
    ]

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: messages,
      temperature: 0.7,
      max_tokens: 500,
    })

    const responseText = completion.choices[0].message.content

    // Try to extract structured data from response
    const extractedData = extractCandidateData(responseText, userMessage)

    return {
      content: responseText,
      data: extractedData,
    }
  } catch (error) {
    console.error('OpenAI API Error:', error)
    throw error
  }
}

// Extract candidate data from AI response or user input
const extractCandidateData = (responseText, userMessage) => {
  const lowerInput = userMessage.toLowerCase()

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

// Extract profile information from text
const extractProfileFromText = (text, userInput) => {
  const nameMatch = text.match(/(?:name|Name):\s*([A-Z][a-z]+(?:\s+[A-Z][a-z]+)+)/)
  const name = nameMatch ? nameMatch[1] : extractNameFromInput(userInput)

  const emailMatch = text.match(/[\w.-]+@[\w.-]+\.\w+/)
  const email = emailMatch ? emailMatch[0] : ''

  const skillsMatch = text.match(/(?:skills|Skills):\s*([^.]+)/i)
  const skillsText = skillsMatch ? skillsMatch[1] : ''
  const skills = skillsText
    .split(/[,;]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .slice(0, 10)

  const expMatch = text.match(/(\d+)\s*(?:years?|yrs?)/i)
  const experience = expMatch ? `${expMatch[1]} years` : ''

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
    matchScore: Math.min(60 + skills.length * 5, 100),
  }
}

const extractNameFromInput = (input) => {
  const nameMatch = input.match(/(?:for|search|find)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)+)/i)
  return nameMatch ? nameMatch[1] : 'Unknown Candidate'
}

const extractEducation = (text) => {
  const eduMatch = text.match(/(?:education|Education|degree|Degree):\s*([^.]+)/i)
  return eduMatch ? eduMatch[1].trim() : ''
}

