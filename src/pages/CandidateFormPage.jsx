import { useState, useEffect } from 'react'
import { useCandidate } from '../context/CandidateContext'
import { CheckCircle, Edit2, Sparkles, Save } from 'lucide-react'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Card, { CardHeader, CardBody } from '../components/ui/Card'
import SkillTag from '../components/ui/SkillTag'

const CandidateFormPage = () => {
  const { currentCandidate, formData, setFormDataState } = useCandidate()
  const [formValues, setFormValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    education: '',
    location: '',
    availability: '',
    skills: [],
    coverLetter: '',
    notes: '',
  })
  const [autoFilledFields, setAutoFilledFields] = useState(new Set())
  const [editedFields, setEditedFields] = useState(new Set())
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    // Initialize form with candidate data or form data
    const initialData = currentCandidate || formData?.profile || {}
    
    const initialValues = {
      fullName: initialData.name || '',
      email: initialData.email || '',
      phone: initialData.phone || '',
      experience: initialData.experience || '',
      education: initialData.education || '',
      location: initialData.location || '',
      availability: initialData.availability || '',
      skills: initialData.skills || [],
      coverLetter: '',
      notes: '',
    }

    setFormValues(initialValues)
    
    // Mark auto-filled fields
    const autoFilled = new Set()
    Object.keys(initialValues).forEach(key => {
      if (initialValues[key] && initialValues[key] !== '' && !Array.isArray(initialValues[key])) {
        autoFilled.add(key)
      }
      if (Array.isArray(initialValues[key]) && initialValues[key].length > 0) {
        autoFilled.add(key)
      }
    })
    setAutoFilledFields(autoFilled)
  }, [currentCandidate, formData])

  const handleChange = (field, value) => {
    setFormValues(prev => ({ ...prev, [field]: value }))
    
    // Mark as edited if it was auto-filled
    if (autoFilledFields.has(field)) {
      setEditedFields(prev => new Set([...prev, field]))
    }
    
    setSaved(false)
  }

  const handleSkillAdd = (skill) => {
    const currentSkills = formValues.skills || []
    if (skill.trim() && !currentSkills.includes(skill.trim())) {
      handleChange('skills', [...currentSkills, skill.trim()])
    }
  }

  const handleSkillRemove = (skill) => {
    const currentSkills = formValues.skills || []
    handleChange('skills', currentSkills.filter(s => s !== skill))
  }

  const handleSave = () => {
    // Save form data
    setFormDataState({ profile: formValues })
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const renderField = (field, label, type = 'text', options = {}) => {
    const isAutoFilled = autoFilledFields.has(field)
    const isEdited = editedFields.has(field)
    const value = formValues[field] || ''

    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-gray-700">
            {label}
            {options.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          {isAutoFilled && (
            <div className="flex items-center space-x-1 text-xs">
              {isEdited ? (
                <span className="text-orange-600 flex items-center space-x-1">
                  <Edit2 className="w-3 h-3" />
                  <span>Edited</span>
                </span>
              ) : (
                <span className="text-green-600 flex items-center space-x-1 bg-green-50 px-2 py-0.5 rounded-full">
                  <Sparkles className="w-3 h-3" />
                  <span>Auto-filled</span>
                </span>
              )}
            </div>
          )}
        </div>
        
        {field === 'skills' ? (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2 min-h-[3rem] p-3 border border-gray-300 rounded-lg bg-gray-50">
              {formValues.skills && formValues.skills.length > 0 ? (
                formValues.skills.map((skill, idx) => (
                  <SkillTag
                    key={idx}
                    skill={skill}
                    onRemove={handleSkillRemove}
                    variant={isAutoFilled && !isEdited ? 'success' : 'default'}
                  />
                ))
              ) : (
                <span className="text-gray-400 text-sm">No skills added</span>
              )}
            </div>
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="Add a skill and press Enter"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    handleSkillAdd(e.target.value)
                    e.target.value = ''
                  }
                }}
              />
            </div>
          </div>
        ) : type === 'textarea' ? (
          <textarea
            value={value}
            onChange={(e) => handleChange(field, e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              isAutoFilled && !isEdited ? 'border-green-300 bg-green-50' : 'border-gray-300'
            }`}
            rows={4}
            placeholder={options.placeholder}
          />
        ) : type === 'select' ? (
          <select
            value={value}
            onChange={(e) => handleChange(field, e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              isAutoFilled && !isEdited ? 'border-green-300 bg-green-50' : 'border-gray-300'
            }`}
          >
            <option value="">Select an option</option>
            {options.options?.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        ) : (
          <input
            type={type}
            value={value}
            onChange={(e) => handleChange(field, e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              isAutoFilled && !isEdited ? 'border-green-300 bg-green-50' : 'border-gray-300'
            }`}
            placeholder={options.placeholder}
            disabled={options.disabled}
          />
        )}
        
        {isAutoFilled && !isEdited && (
          <p className="text-xs text-green-600 flex items-center space-x-1">
            <CheckCircle className="w-3 h-3" />
            <span>This field was automatically filled from candidate data</span>
          </p>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 fade-in">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 gradient-text">Candidate Application Form</h1>
          <p className="text-gray-600 fade-in-delay-1">
            Review and edit candidate information. Fields marked with "Auto-filled" were automatically populated.
          </p>
        </div>

        {/* Form */}
        <Card className="fade-in-delay-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Personal Information</h2>
              {saved && (
                <div className="flex items-center space-x-2 text-green-600 fade-in scale-in">
                  <CheckCircle className="w-5 h-5 animate-pulse" />
                  <span className="text-sm font-medium">Saved successfully!</span>
                </div>
              )}
            </div>
          </CardHeader>
          
          <CardBody>
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {renderField('fullName', 'Full Name', 'text', { required: true, placeholder: 'Enter full name' })}
                {renderField('email', 'Email Address', 'email', { required: true, placeholder: 'Enter email' })}
                {renderField('phone', 'Phone Number', 'tel', { placeholder: 'Enter phone number' })}
                {renderField('location', 'Location', 'text', { placeholder: 'Enter location' })}
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {renderField('experience', 'Years of Experience', 'text', { placeholder: 'e.g., 5 years' })}
                  {renderField('education', 'Education', 'text', { placeholder: 'Enter education details' })}
                  {renderField('availability', 'Availability', 'select', {
                    options: ['Immediate', '1 week', '2 weeks', '1 month', '2 months', '3+ months']
                  })}
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills & Expertise</h3>
                {renderField('skills', 'Skills', 'skills')}
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Information</h3>
                {renderField('coverLetter', 'Cover Letter', 'textarea', { placeholder: 'Enter cover letter...' })}
                {renderField('notes', 'Internal Notes', 'textarea', { placeholder: 'Add any internal notes...' })}
              </div>

              <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                <Button type="button" variant="outline" onClick={() => window.history.back()}>
                  Cancel
                </Button>
                <Button type="submit" onClick={handleSave}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Form
                </Button>
              </div>
            </form>
          </CardBody>
        </Card>

        {/* Info Card */}
        <Card className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 fade-in-delay-3">
          <CardBody>
            <div className="flex items-start space-x-3">
              <Sparkles className="w-5 h-5 text-blue-600 mt-0.5 animate-pulse-slow" />
              <div>
                <h3 className="font-semibold text-blue-900 mb-1">About Auto-filled Fields</h3>
                <p className="text-sm text-blue-800">
                  Fields marked with "Auto-filled" were automatically populated from LinkedIn profiles or resume parsing. 
                  You can edit any field as needed. Edited fields will be marked accordingly.
                </p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}

export default CandidateFormPage

