import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Send, Sparkles, Upload, MessageSquare, FileText, Search } from 'lucide-react'
import MessageBubble from '../components/ui/MessageBubble'
import Button from '../components/ui/Button'
import ResumeUploadModal from '../components/ResumeUploadModal'
import Card from '../components/ui/Card'
import { useCandidate } from '../context/CandidateContext'
import { generateAIResponse, generateSimulatedResponse } from '../services/aiService'
import { fetchLinkedInProfile, parseManualLinkedInInput } from '../services/linkedinService'

const ChatPage = () => {
  const { addCandidate, setCurrentCandidateData, setFormDataState, currentCandidate } = useCandidate()
  const navigate = useNavigate()
  
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: "Hello! I'm your AI recruitment assistant. I can help you profile candidates by:\n\n• Searching LinkedIn profiles\n• Parsing resumes\n• Extracting skills and experience\n• Auto-filling HR forms\n\nHow can I assist you today?",
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showResumeModal, setShowResumeModal] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = {
      id: messages.length + 1,
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    const userInput = input
    setInput('')
    setIsLoading(true)

    try {
      // Check if user wants LinkedIn profile
      const lowerInput = userInput.toLowerCase()
      const hasLinkedInUrl = /https?:\/\/[^\s]+linkedin\.com[^\s]*/i.test(userInput)
      
      if (lowerInput.includes('linkedin') || hasLinkedInUrl) {
        // Extract LinkedIn URL if present
        const urlMatch = userInput.match(/https?:\/\/[^\s]+linkedin\.com[^\s]*/i)
        const profileUrl = urlMatch ? urlMatch[0] : userInput
        
        try {
          let profileData
          
          // If it's a URL, try to fetch it
          if (urlMatch) {
            profileData = await fetchLinkedInProfile(profileUrl)
          } else {
            // If it's text input, parse it manually
            const { parseManualLinkedInInput } = await import('../services/linkedinService')
            profileData = await parseManualLinkedInInput(userInput)
          }
          
          const candidate = addCandidate(profileData)
          setCurrentCandidateData({ type: 'profile', profile: profileData })
          
          const aiResponse = {
            id: messages.length + 2,
            role: 'assistant',
            content: `I've extracted the LinkedIn profile information:\n\n• Name: ${profileData.name}\n• Current Position: ${profileData.currentPosition || 'N/A'}\n• Company: ${profileData.company || 'N/A'}\n• Experience: ${profileData.experience}\n• Location: ${profileData.location}\n• Skills: ${profileData.skills?.join(', ') || 'N/A'}\n• Education: ${profileData.education}\n\nWould you like me to generate a form with this information?`,
            timestamp: new Date(),
            data: {
              type: 'profile',
              profile: profileData
            }
          }
          setMessages(prev => [...prev, aiResponse])
          setIsLoading(false)
          return
        } catch (error) {
          // If LinkedIn extraction fails, continue to AI chat which might handle it
          console.warn('LinkedIn extraction failed, trying AI chat:', error.message)
          // Don't return - let it fall through to AI chat handler
        }
      }

      // Use AI service for chat
      const conversationHistory = messages.slice(-5).map(msg => ({
        role: msg.role,
        content: msg.content
      }))

      let aiResponseData
      try {
        aiResponseData = await generateAIResponse(userInput, conversationHistory)
      } catch (error) {
        // OpenAI not configured is expected in demo mode - use fallback silently
        if (error.message.includes('API key not configured')) {
          aiResponseData = generateSimulatedResponse(userInput)
        } else {
          console.error('AI API error:', error)
          // Fallback to simulated response for any error
          aiResponseData = generateSimulatedResponse(userInput)
        }
      }

      const aiResponse = {
        id: messages.length + 2,
        role: 'assistant',
        content: aiResponseData.content,
        timestamp: new Date(),
        data: aiResponseData.data
      }

      setMessages(prev => [...prev, aiResponse])
      
      if (aiResponse.data) {
        if (aiResponse.data.type === 'profile') {
          const candidate = addCandidate(aiResponse.data.profile)
          setCurrentCandidateData(aiResponse.data)
        } else if (aiResponse.data.type === 'form') {
          setFormDataState(aiResponse.data)
        }
      }
      
    } catch (error) {
      console.error('Error in handleSend:', error)
      const errorMessage = {
        id: messages.length + 2,
        role: 'assistant',
        content: `I encountered an error: ${error.message}. Please try again or check your API configuration.`,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleResumeUpload = (extractedData) => {
    const candidate = addCandidate(extractedData)
    setCurrentCandidateData({ type: 'profile', profile: extractedData })
    const newMessage = {
      id: messages.length + 1,
      role: 'assistant',
      content: `Resume processed successfully! I've extracted the following information:\n\n• Name: ${extractedData.name}\n• Email: ${extractedData.email}\n• Experience: ${extractedData.experience}\n• Skills: ${extractedData.skills.join(', ')}\n• Education: ${extractedData.education}\n• Location: ${extractedData.location}\n\nWould you like me to generate a form with this data? You can view it in the Form section.`,
      timestamp: new Date(),
      data: { type: 'profile', profile: extractedData }
    }
    setMessages(prev => [...prev, newMessage])
  }

  const handleQuickAction = (action) => {
    const actions = {
      linkedin: "Search LinkedIn for a candidate profile",
      upload: () => setShowResumeModal(true),
      form: () => {
        if (currentCandidate) {
          navigate('/form')
        } else {
          setInput("Generate a form with the candidate data")
        }
      }
    }

    if (typeof actions[action] === 'function') {
      actions[action]()
    } else {
      setInput(actions[action])
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-80 bg-white border-r border-gray-200 flex flex-col slide-in-left shadow-lg">
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center space-x-3 mb-4 fade-in">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-xl shadow-lg hover:scale-110 transition-transform duration-300 animate-float">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">AI Assistant</h2>
              <p className="text-sm text-gray-500">Recruitment Helper</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 bg-gradient-to-r from-green-50 to-emerald-50 px-3 py-1.5 rounded-full w-fit border border-green-200 shadow-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-lg"></div>
            <span className="text-xs font-medium text-green-700">Active</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">
              Quick Actions
            </h3>
            
            <Card hover className="cursor-pointer group" onClick={() => handleQuickAction('linkedin')}>
              <div className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-blue-100 to-blue-200 p-2 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-md">
                    <Search className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 text-sm group-hover:text-blue-600 transition-colors duration-300">Search LinkedIn</h4>
                    <p className="text-xs text-gray-500">Find candidate profiles</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card hover className="cursor-pointer group" onClick={() => handleQuickAction('upload')}>
              <div className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-purple-100 to-purple-200 p-2 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-md">
                    <Upload className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 text-sm group-hover:text-purple-600 transition-colors duration-300">Upload Resume</h4>
                    <p className="text-xs text-gray-500">Parse candidate resume</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card hover className="cursor-pointer group" onClick={() => handleQuickAction('form')}>
              <div className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-green-100 to-green-200 p-2 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-md">
                    <FileText className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 text-sm group-hover:text-green-600 transition-colors duration-300">Generate Form</h4>
                    <p className="text-xs text-gray-500">Create HR form</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {currentCandidate && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">
                Current Candidate
              </h3>
              <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/form')}>
                <div className="p-4">
                  <h4 className="font-semibold text-gray-900 mb-1">
                    {currentCandidate.profile?.name || 'No candidate'}
                  </h4>
                  <p className="text-xs text-gray-500 mb-2">
                    {currentCandidate.profile?.email || ''}
                  </p>
                  {currentCandidate.profile?.matchScore && (
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${currentCandidate.profile.matchScore}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-medium text-gray-700">
                        {currentCandidate.profile.matchScore}%
                      </span>
                    </div>
                  )}
                  <Button size="sm" variant="outline" className="w-full mt-3" onClick={(e) => { e.stopPropagation(); navigate('/form'); }}>
                    View Form
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </aside>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="bg-gradient-to-r from-white to-blue-50 border-b border-gray-200 px-6 py-4 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900 fade-in">Chat Interface</h1>
          <p className="text-sm text-gray-500 fade-in-delay-1">Conversational AI for candidate processing</p>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <div className="max-w-4xl mx-auto space-y-4">
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message.content}
                role={message.role}
                timestamp={message.timestamp}
              />
            ))}
            
            {isLoading && (
              <MessageBubble
                message=""
                role="assistant"
                isTyping={true}
              />
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-end space-x-3">
              <div className="flex-1">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message... (e.g., 'Search LinkedIn for John Doe' or 'Upload resume')"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all duration-300 hover:border-blue-400 shadow-sm"
                  rows="2"
                  aria-label="Message input"
                />
              </div>
              <Button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                loading={isLoading}
                aria-label="Send message"
                className="btn-smooth"
              >
                <Send className="w-5 h-5 group-hover:translate-x-0.5 transition-transform duration-300" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2 ml-1">
              Press Enter to send, Shift+Enter for new line
            </p>
          </div>
        </div>
      </div>

      {/* Resume Upload Modal */}
      <ResumeUploadModal
        isOpen={showResumeModal}
        onClose={() => setShowResumeModal(false)}
        onUpload={handleResumeUpload}
      />
    </div>
  )
}

export default ChatPage


