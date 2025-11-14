import { useState, useRef } from 'react'
import { Upload, FileText, X, CheckCircle } from 'lucide-react'
import Modal from './ui/Modal'
import Button from './ui/Button'
import Loading from './ui/Loading'
import { parseResume } from '../services/resumeParserService'

const ResumeUploadModal = ({ isOpen, onClose, onUpload }) => {
  const [dragActive, setDragActive] = useState(false)
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploaded, setUploaded] = useState(false)
  const fileInputRef = useRef(null)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file) => {
    // Validate file type
    const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    if (!validTypes.includes(file.type)) {
      alert('Please upload a PDF or Word document')
      return
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB')
      return
    }

    setFile(file)
  }

  const handleUpload = async () => {
    if (!file) return

    setUploading(true)
    
    try {
      // Parse resume using service
      const extractedData = await parseResume(file)
      
      setUploading(false)
      setUploaded(true)
      
      setTimeout(() => {
        onUpload(extractedData)
        handleClose()
      }, 1500)
    } catch (error) {
      console.error('Resume parsing error:', error)
      setUploading(false)
      alert(`Error parsing resume: ${error.message}. Please try again or check your API configuration.`)
    }
  }

  const handleClose = () => {
    setFile(null)
    setUploaded(false)
    setUploading(false)
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Upload Resume" size="lg">
      <div className="space-y-6">
        {/* Upload Area */}
        {!uploaded ? (
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`
              border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300
              ${dragActive ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-blue-100 scale-105 shadow-lg' : 'border-gray-300 bg-gradient-to-br from-gray-50 to-gray-100'}
              ${file ? 'border-green-500 bg-gradient-to-br from-green-50 to-green-100' : ''}
              hover:border-blue-400 hover:shadow-md
            `}
          >
            {uploading ? (
              <div className="fade-in">
                <Loading text="Processing resume..." />
              </div>
            ) : file ? (
              <div className="space-y-4 fade-in scale-in">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto animate-pulse" />
                <div>
                  <FileText className="w-12 h-12 text-gray-600 mx-auto mb-2 animate-float" />
                  <p className="text-lg font-semibold text-gray-900">{file.name}</p>
                  <p className="text-sm text-gray-500">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                <Button
                  onClick={() => setFile(null)}
                  variant="ghost"
                  size="sm"
                >
                  Remove File
                </Button>
              </div>
            ) : (
              <div className="space-y-4 fade-in">
                <Upload className="w-16 h-16 text-gray-400 mx-auto animate-float" />
                <div>
                  <p className="text-lg font-semibold text-gray-900 mb-2">
                    Drag and drop your resume here
                  </p>
                  <p className="text-sm text-gray-500 mb-4">or</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleChange}
                    className="hidden"
                    id="resume-upload"
                  />
                  <label htmlFor="resume-upload">
                    <Button
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                      className="cursor-pointer"
                    >
                      Browse Files
                    </Button>
                  </label>
                </div>
                <p className="text-xs text-gray-500">
                  Supported formats: PDF, DOC, DOCX (Max 10MB)
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Resume Processed Successfully!
            </h3>
            <p className="text-gray-600">
              Extracting candidate information...
            </p>
          </div>
        )}

        {/* Action Buttons */}
        {!uploaded && (
          <div className="flex justify-end space-x-3">
            <Button variant="ghost" onClick={handleClose} disabled={uploading}>
              Cancel
            </Button>
            <Button
              onClick={handleUpload}
              disabled={!file || uploading}
              loading={uploading}
            >
              {uploading ? 'Processing...' : 'Process Resume'}
            </Button>
          </div>
        )}
      </div>
    </Modal>
  )
}

export default ResumeUploadModal


