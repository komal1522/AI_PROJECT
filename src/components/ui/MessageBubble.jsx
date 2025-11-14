import { Bot, User } from 'lucide-react'

const MessageBubble = ({ message, role, timestamp, isTyping = false }) => {
  const isUser = role === 'user'
  
  return (
    <div
      className={`flex items-start space-x-3 mb-4 chat-message ${
        isUser ? 'flex-row-reverse space-x-reverse' : ''
      }`}
      role="article"
      aria-label={`${isUser ? 'User' : 'Assistant'} message`}
    >
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-110 ${
          isUser
            ? 'bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg'
            : 'bg-gradient-to-br from-purple-500 via-pink-500 to-purple-600 shadow-lg animate-pulse-slow'
        }`}
        aria-hidden="true"
      >
        {isUser ? (
          <User className="w-5 h-5 text-white" />
        ) : (
          <Bot className="w-5 h-5 text-white" />
        )}
      </div>

      {/* Message Content */}
      <div
        className={`flex-1 rounded-2xl px-4 py-3 max-w-[80%] transition-all duration-300 ${
          isUser
            ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg'
            : 'bg-white text-gray-800 shadow-md border border-gray-100 hover:shadow-lg'
        }`}
      >
        {isTyping ? (
          <div className="flex space-x-2" aria-label="Typing indicator">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          </div>
        ) : (
          <>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{message}</p>
            {timestamp && (
              <span
                className={`text-xs mt-1 block ${
                  isUser ? 'text-blue-100' : 'text-gray-500'
                }`}
              >
                {timestamp.toLocaleTimeString()}
              </span>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default MessageBubble


