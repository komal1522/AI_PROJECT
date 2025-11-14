import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Sparkles } from 'lucide-react'

const ChatInterface = ({ onResponse }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: "Hello! I'm your AI recruitment assistant. I can help you profile candidates and generate custom forms. How can I assist you today?",
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = {
      id: messages.length + 1,
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    // Simulate AI response (replace with actual API call)
    setTimeout(() => {
      const aiResponse = generateAIResponse(input)
      setMessages(prev => [...prev, aiResponse])
      
      // Extract structured data if present
      if (aiResponse.data) {
        onResponse(aiResponse.data)
      }
      
      setIsLoading(false)
    }, 1000)
  }

  const generateAIResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase()
    
    // Simulate intelligent responses
    if (lowerInput.includes('profile') || lowerInput.includes('candidate')) {
      return {
        id: messages.length + 2,
        role: 'assistant',
        content: "I've analyzed the candidate information. Here's the profile I've generated based on the conversation.",
        timestamp: new Date(),
        data: {
          type: 'profile',
          profile: {
            name: 'John Doe',
            email: 'john.doe@example.com',
            experience: '5 years',
            skills: ['React', 'Node.js', 'Python', 'AWS'],
            education: 'BS Computer Science',
            location: 'San Francisco, CA',
            availability: 'Immediate',
            matchScore: 92
          }
        }
      }
    } else if (lowerInput.includes('form') || lowerInput.includes('generate')) {
      return {
        id: messages.length + 2,
        role: 'assistant',
        content: "I've generated a custom form based on your requirements. You can view and customize it in the Form Generator tab.",
        timestamp: new Date(),
        data: {
          type: 'form',
          fields: [
            { id: 1, type: 'text', label: 'Full Name', required: true, placeholder: 'Enter full name' },
            { id: 2, type: 'email', label: 'Email Address', required: true, placeholder: 'Enter email' },
            { id: 3, type: 'select', label: 'Experience Level', required: true, options: ['Entry', 'Mid', 'Senior'] },
            { id: 4, type: 'textarea', label: 'Cover Letter', required: false, placeholder: 'Tell us about yourself' },
            { id: 5, type: 'file', label: 'Resume', required: true }
          ]
        }
      }
    } else {
      return {
        id: messages.length + 2,
        role: 'assistant',
        content: "I understand. I can help you with candidate profiling and form generation. Try asking me to 'profile a candidate' or 'generate a form'.",
        timestamp: new Date()
      }
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
        <div className="flex items-center space-x-3">
          <div className="bg-white/20 p-2 rounded-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-white font-semibold text-lg">AI Assistant</h2>
            <p className="text-white/80 text-sm">Intelligent candidate profiling</p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="h-[500px] overflow-y-auto p-6 bg-gray-50">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-3 ${
                message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div
                className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                  message.role === 'user'
                    ? 'bg-blue-600'
                    : 'bg-gradient-to-br from-purple-500 to-pink-500'
                }`}
              >
                {message.role === 'user' ? (
                  <User className="w-5 h-5 text-white" />
                ) : (
                  <Bot className="w-5 h-5 text-white" />
                )}
              </div>
              <div
                className={`flex-1 rounded-lg px-4 py-3 max-w-[80%] ${
                  message.role === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-800 shadow-sm border border-gray-200'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                <span className={`text-xs mt-1 block ${
                  message.role === 'user' ? 'text-blue-100' : 'text-gray-500'
                }`}>
                  {message.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-white rounded-lg px-4 py-3 shadow-sm border border-gray-200">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 p-4 bg-white">
        <div className="flex items-end space-x-3">
          <div className="flex-1">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message... (e.g., 'Profile a candidate' or 'Generate a form')"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows="2"
            />
          </div>
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md hover:shadow-lg"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2 ml-1">
          Press Enter to send, Shift+Enter for new line
        </p>
      </div>
    </div>
  )
}

export default ChatInterface

