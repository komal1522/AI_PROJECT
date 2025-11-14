import axios from 'axios'

// Fetch LinkedIn profile using Proxycurl API or AI extraction
export const fetchLinkedInProfile = async (profileUrl) => {
  try {
    // Try Proxycurl API if available
    if (process.env.PROXYCURL_API_KEY) {
      return await fetchWithProxycurl(profileUrl)
    }

    // Fallback: Use AI to extract from LinkedIn URL
    console.info('ℹ️ Proxycurl not configured. Using AI extraction from LinkedIn URL...')
    return await extractLinkedInWithAI(profileUrl)
  } catch (error) {
    console.error('LinkedIn fetch error:', error)
    // Try AI extraction as final fallback
    try {
      console.info('ℹ️ Attempting AI extraction as fallback...')
      return await extractLinkedInWithAI(profileUrl)
    } catch (aiError) {
      console.error('AI extraction also failed:', aiError)
      throw new Error('Unable to extract LinkedIn data. Please configure PROXYCURL_API_KEY or OPENAI_API_KEY')
    }
  }
}

// Fetch using Proxycurl API
const fetchWithProxycurl = async (profileUrl) => {
  try {
    const response = await axios.get('https://nubela.co/proxycurl/api/v2/linkedin', {
      headers: {
        Authorization: `Bearer ${process.env.PROXYCURL_API_KEY}`,
      },
      params: {
        url: profileUrl,
        skills: 'include',
        inferred_salary: 'include',
        personal_email: 'include',
        personal_contact_number: 'include',
      },
    })

    const data = response.data

    return {
      name: data.full_name || '',
      email: data.personal_emails?.[0] || data.email || '',
      phone: data.personal_numbers?.[0] || '',
      experience: extractExperienceFromLinkedIn(data),
      skills: data.skills?.map((s) => s.name || s) || [],
      education: extractEducationFromLinkedIn(data),
      location: `${data.city || ''}, ${data.state || ''}, ${data.country || ''}`.trim().replace(/^,\s*|,\s*$/g, ''),
      availability: 'Immediate',
      matchScore: calculateMatchScore(data.skills?.length || 0),
      currentPosition: data.experiences?.[0]?.title || '',
      company: data.experiences?.[0]?.company || '',
    }
  } catch (error) {
    console.error('Proxycurl API error:', error)
    throw error
  }
}

// Extract experience from LinkedIn data
const extractExperienceFromLinkedIn = (data) => {
  if (data.experiences && data.experiences.length > 0) {
    const totalYears = data.experiences.reduce((total, exp) => {
      const start = exp.starts_at
      const end = exp.ends_at || new Date()
      if (start) {
        const years = (new Date(end) - new Date(start.year, start.month || 0)) / (1000 * 60 * 60 * 24 * 365)
        return total + Math.max(0, years)
      }
      return total
    }, 0)
    return `${Math.round(totalYears)} years`
  }
  return 'Experience not specified'
}

// Extract education from LinkedIn data
const extractEducationFromLinkedIn = (data) => {
  if (data.education && data.education.length > 0) {
    const edu = data.education[0]
    return `${edu.degree_name || ''} ${edu.school || ''}`.trim()
  }
  return 'Education not specified'
}

const calculateMatchScore = (skillsCount) => {
  return Math.min(60 + skillsCount * 5, 100)
}

// Extract LinkedIn data using AI (fallback when Proxycurl is not available)
const extractLinkedInWithAI = async (profileUrl) => {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OpenAI API key required for LinkedIn extraction. Please configure OPENAI_API_KEY or PROXYCURL_API_KEY')
  }

  try {
    const { default: OpenAI } = await import('openai')
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })

    const prompt = `Extract candidate information from this LinkedIn profile URL or text. 
If it's a URL, provide general guidance. If it's text, extract structured data.
Return ONLY valid JSON:

{
  "name": "full name",
  "email": "email if available or empty string",
  "phone": "phone if available or empty string",
  "experience": "years of experience or estimated years",
  "skills": ["skill1", "skill2", ...],
  "education": "education summary",
  "location": "city, state or country",
  "currentPosition": "current job title",
  "company": "current company",
  "availability": "Immediate or Available"
}

LinkedIn profile URL or text:
${profileUrl}

Note: If only a URL is provided without text content, extract what you can infer from the URL structure or provide reasonable defaults based on common LinkedIn profile patterns.`

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
      temperature: 0.3,
    })

    const extracted = JSON.parse(completion.choices[0].message.content)
    
    // Ensure all required fields exist
    return {
      name: extracted.name || 'Candidate',
      email: extracted.email || '',
      phone: extracted.phone || '',
      experience: extracted.experience || 'Not specified',
      skills: Array.isArray(extracted.skills) ? extracted.skills : [],
      education: extracted.education || 'Not specified',
      location: extracted.location || 'Not specified',
      currentPosition: extracted.currentPosition || '',
      company: extracted.company || '',
      availability: extracted.availability || 'Immediate',
      matchScore: calculateMatchScore(extracted.skills?.length || 0),
    }
  } catch (error) {
    console.error('AI extraction error:', error)
    throw error
  }
}

// Manual input handler (when API is not available)
export const parseManualLinkedInInput = async (inputText) => {
  // Use AI to extract structured data from manual input
  if (process.env.OPENAI_API_KEY) {
    try {
      const { default: OpenAI } = await import('openai')
      const openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      })

      const prompt = `Extract candidate information from this LinkedIn profile text and return ONLY valid JSON:

{
  "name": "full name",
  "email": "email if available",
  "phone": "phone if available",
  "experience": "years of experience",
  "skills": ["skill1", "skill2", ...],
  "education": "education summary",
  "location": "city, state or country",
  "currentPosition": "current job title",
  "company": "current company"
}

LinkedIn profile text:
${inputText}`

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
        availability: extracted.availability || 'Immediate',
      }
    } catch (error) {
      console.error('AI extraction error:', error)
      throw error
    }
  } else {
    // Fallback to simulated data if OpenAI is not configured
    console.warn('OpenAI not configured. Using simulated LinkedIn data.')
    return generateSimulatedLinkedInData(inputText)
  }
}

// Generate simulated LinkedIn data as final fallback
const generateSimulatedLinkedInData = (inputText) => {
  // Try to extract name from input
  const nameMatch = inputText.match(/(?:name|profile)[:\s]+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)+)/i)
  const name = nameMatch ? nameMatch[1] : 'John Doe'
  
  return {
    name: name,
    email: '',
    phone: '',
    experience: '5 years',
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'SQL'],
    education: 'Bachelor\'s Degree in Computer Science',
    location: 'San Francisco, CA',
    currentPosition: 'Senior Software Engineer',
    company: 'Tech Company Inc.',
    availability: 'Immediate',
    matchScore: 85,
  }
}

