import { User, Mail, Briefcase, GraduationCap, MapPin, Calendar, Award, TrendingUp } from 'lucide-react'

const CandidateProfile = ({ data }) => {
  if (!data) {
    return (
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-12">
        <div className="text-center">
          <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <User className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No Candidate Profile Yet</h3>
          <p className="text-gray-500 mb-6">
            Start a conversation in the Chat Interface to generate a candidate profile.
          </p>
          <div className="inline-flex items-center space-x-2 text-sm text-blue-600 bg-blue-50 px-4 py-2 rounded-full">
            <span>💡</span>
            <span>Try asking: "Profile a candidate" or "Analyze candidate information"</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <User className="w-10 h-10" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-1">{data.name}</h2>
              <p className="text-white/90 text-lg">{data.email}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
              <div className="text-sm text-white/80 mb-1">Match Score</div>
              <div className="text-3xl font-bold">{data.matchScore}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Match Score Indicator */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Profile Match</span>
          <span className="text-sm font-semibold text-blue-600">{data.matchScore}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${data.matchScore}%` }}
          ></div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Experience Card */}
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 card-hover">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Briefcase className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Experience</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">{data.experience}</p>
          <p className="text-sm text-gray-600">Professional experience</p>
        </div>

        {/* Education Card */}
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 card-hover">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-purple-100 p-2 rounded-lg">
              <GraduationCap className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Education</h3>
          </div>
          <p className="text-lg font-semibold text-gray-900 mb-1">{data.education}</p>
          <p className="text-sm text-gray-600">Academic background</p>
        </div>

        {/* Location Card */}
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 card-hover">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-green-100 p-2 rounded-lg">
              <MapPin className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Location</h3>
          </div>
          <p className="text-lg font-semibold text-gray-900 mb-1">{data.location}</p>
          <p className="text-sm text-gray-600">Current location</p>
        </div>

        {/* Availability Card */}
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 card-hover">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-orange-100 p-2 rounded-lg">
              <Calendar className="w-5 h-5 text-orange-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Availability</h3>
          </div>
          <p className="text-lg font-semibold text-gray-900 mb-1">{data.availability}</p>
          <p className="text-sm text-gray-600">Start date</p>
        </div>
      </div>

      {/* Skills Section */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-indigo-100 p-2 rounded-lg">
            <Award className="w-5 h-5 text-indigo-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800">Skills & Expertise</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {data.skills.map((skill, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-full text-sm font-medium text-gray-700 hover:shadow-md transition-shadow"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-4">
        <button className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg">
          Schedule Interview
        </button>
        <button className="flex-1 bg-white text-blue-600 border-2 border-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
          Download Profile
        </button>
        <button className="flex-1 bg-white text-gray-700 border-2 border-gray-300 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
          Share Profile
        </button>
      </div>
    </div>
  )
}

export default CandidateProfile

