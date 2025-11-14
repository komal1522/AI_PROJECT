import axios from 'axios'

// Extract using Affinda API
export const extractWithAffinda = async (fileBuffer, mimeType) => {
  try {
    const formData = new FormData()
    const blob = new Blob([fileBuffer], { type: mimeType })
    formData.append('file', blob, 'resume.pdf')

    const response = await axios.post(
      'https://api.affinda.com/v3/resumes',
      formData,
      {
        headers: {
          'Authorization': `Bearer ${process.env.AFFINDA_API_KEY}`,
          'Content-Type': 'multipart/form-data',
        },
      }
    )

    const data = response.data.data

    return {
      name: `${data.firstName || ''} ${data.lastName || ''}`.trim() || 'Candidate',
      email: data.emails?.[0] || '',
      phone: data.phoneNumbers?.[0] || '',
      experience: data.yearsOfExperience ? `${data.yearsOfExperience} years` : 'Not specified',
      skills: data.skills?.map(s => s.name || s) || [],
      education: data.education?.[0] ? 
        `${data.education[0].accreditation?.education || ''} ${data.education[0].organization || ''}`.trim() : 
        'Not specified',
      location: data.location?.rawInput || 'Not specified',
      availability: 'Immediate',
      matchScore: Math.min(60 + (data.skills?.length || 0) * 5, 100),
      currentPosition: data.currentOccupation?.jobTitle || '',
      company: data.currentOccupation?.organization || '',
    }
  } catch (error) {
    console.error('Affinda API error:', error)
    throw error
  }
}

// Extract using OpenAI
export const extractWithAI = async (text) => {
  try {
    const { default: OpenAI } = await import('openai')
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })

    const prompt = `Extract candidate information from this resume text and return ONLY valid JSON:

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

Resume text:
${text.substring(0, 8000)}`

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
      temperature: 0.3,
    })

    const extracted = JSON.parse(completion.choices[0].message.content)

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
      availability: 'Immediate',
      matchScore: Math.min(60 + (extracted.skills?.length || 0) * 5, 100),
    }
  } catch (error) {
    console.error('AI extraction error:', error)
    throw error
  }
}

