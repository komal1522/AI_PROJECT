const Card = ({ children, className = '', hover = false, ...props }) => {
  return (
    <div
      className={`
        bg-white rounded-xl shadow-md border border-gray-200
        transition-all duration-300 ease-out
        ${hover ? 'card-hover cursor-pointer' : 'hover:shadow-lg'}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
}

export const CardHeader = ({ children, className = '' }) => (
  <div className={`p-6 border-b border-gray-200 ${className}`}>
    {children}
  </div>
)

export const CardBody = ({ children, className = '' }) => (
  <div className={`p-6 ${className}`}>
    {children}
  </div>
)

export const CardFooter = ({ children, className = '' }) => (
  <div className={`p-6 border-t border-gray-200 bg-gray-50 rounded-b-xl ${className}`}>
    {children}
  </div>
)

export default Card


