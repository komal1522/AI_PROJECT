import { X } from 'lucide-react'

const SkillTag = ({ skill, onRemove, variant = 'default', size = 'md' }) => {
  const variants = {
    default: 'bg-blue-50 text-blue-700 border-blue-200',
    primary: 'bg-blue-600 text-white border-blue-700',
    secondary: 'bg-purple-50 text-purple-700 border-purple-200',
    success: 'bg-green-50 text-green-700 border-green-200',
    warning: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  }

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  }

  return (
    <span
      className={`
        inline-flex items-center space-x-1.5 rounded-full border font-medium
        ${variants[variant]} ${sizes[size]}
        transition-all duration-300 hover:shadow-md hover:scale-105 transform
        ${onRemove ? 'pr-1' : ''}
      `}
      role="listitem"
    >
      <span>{skill}</span>
      {onRemove && (
        <button
          onClick={() => onRemove(skill)}
          className="ml-1 hover:bg-black/10 rounded-full p-0.5 transition-all duration-300 hover:scale-110 transform"
          aria-label={`Remove ${skill} skill`}
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </span>
  )
}

export default SkillTag


