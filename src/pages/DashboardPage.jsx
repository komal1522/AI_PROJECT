import { useState, useMemo } from 'react'
import { useCandidate } from '../context/CandidateContext'
import { Search, Filter, SortAsc, SortDesc, User, Mail, MapPin, Briefcase, Calendar, MoreVertical, Eye, Edit, Trash2 } from 'lucide-react'
import Card, { CardBody } from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import SkillTag from '../components/ui/SkillTag'
import { useNavigate } from 'react-router-dom'

const DashboardPage = () => {
  const { candidates, setCurrentCandidateData, deleteCandidate } = useCandidate()
  const navigate = useNavigate()
  
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('dateAdded')
  const [sortOrder, setSortOrder] = useState('desc')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterSkills, setFilterSkills] = useState([])
  const [showFilters, setShowFilters] = useState(false)

  // Get all unique skills from candidates
  const allSkills = useMemo(() => {
    const skillsSet = new Set()
    candidates.forEach(candidate => {
      candidate.skills?.forEach(skill => skillsSet.add(skill))
    })
    return Array.from(skillsSet).sort()
  }, [candidates])

  // Filter and sort candidates
  const filteredCandidates = useMemo(() => {
    let filtered = [...candidates]

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(candidate =>
        candidate.name?.toLowerCase().includes(query) ||
        candidate.email?.toLowerCase().includes(query) ||
        candidate.location?.toLowerCase().includes(query) ||
        candidate.skills?.some(skill => skill.toLowerCase().includes(query))
      )
    }

    // Status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(candidate => candidate.status === filterStatus)
    }

    // Skills filter
    if (filterSkills.length > 0) {
      filtered = filtered.filter(candidate =>
        filterSkills.some(skill => candidate.skills?.includes(skill))
      )
    }

    // Sort
    filtered.sort((a, b) => {
      let aValue, bValue

      switch (sortBy) {
        case 'name':
          aValue = a.name || ''
          bValue = b.name || ''
          break
        case 'matchScore':
          aValue = a.matchScore || 0
          bValue = b.matchScore || 0
          break
        case 'dateAdded':
          aValue = new Date(a.dateAdded)
          bValue = new Date(b.dateAdded)
          break
        default:
          return 0
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

    return filtered
  }, [candidates, searchQuery, filterStatus, filterSkills, sortBy, sortOrder])

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(field)
      setSortOrder('desc')
    }
  }

  const handleViewCandidate = (candidate) => {
    setCurrentCandidateData({ type: 'profile', profile: candidate })
    navigate('/form')
  }

  const handleDeleteCandidate = (id) => {
    if (window.confirm('Are you sure you want to delete this candidate?')) {
      deleteCandidate(id)
    }
  }

  const SortIcon = ({ field }) => {
    if (sortBy !== field) return null
    return sortOrder === 'asc' ? <SortAsc className="w-4 h-4" /> : <SortDesc className="w-4 h-4" />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 fade-in">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 gradient-text">Candidate Dashboard</h1>
          <p className="text-gray-600 fade-in-delay-1">
            Manage and review all candidate profiles. Search, filter, and sort to find the perfect match.
          </p>
        </div>

        {/* Search and Filter Bar */}
        <Card className="mb-6 fade-in-delay-2">
          <CardBody>
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search by name, email, location, or skills..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-400 shadow-sm"
                  />
                </div>
              </div>

              {/* Filter Toggle */}
              <Button
                variant={showFilters ? 'primary' : 'outline'}
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>

            {/* Expanded Filters */}
            {showFilters && (
              <div className="mt-4 pt-4 border-t border-gray-200 space-y-4 slide-in-up">
                {/* Status Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <div className="flex flex-wrap gap-2">
                    {['all', 'Active', 'Pending', 'Archived'].map(status => (
                      <button
                        key={status}
                        onClick={() => setFilterStatus(status)}
                        className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                          filterStatus === status
                            ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm'
                        }`}
                      >
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Skills Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Skills</label>
                  <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                    {allSkills.map(skill => (
                      <button
                        key={skill}
                        onClick={() => {
                          setFilterSkills(prev =>
                            prev.includes(skill)
                              ? prev.filter(s => s !== skill)
                              : [...prev, skill]
                          )
                        }}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                          filterSkills.includes(skill)
                            ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm'
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                {(filterStatus !== 'all' || filterSkills.length > 0) && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setFilterStatus('all')
                      setFilterSkills([])
                    }}
                  >
                    Clear Filters
                  </Button>
                )}
              </div>
            )}
          </CardBody>
        </Card>

        {/* Sort Options */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-600">
            Showing {filteredCandidates.length} of {candidates.length} candidates
          </p>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <button
              onClick={() => handleSort('name')}
              className={`px-3 py-1 rounded-lg text-sm font-medium flex items-center space-x-1 ${
                sortBy === 'name' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span>Name</span>
              <SortIcon field="name" />
            </button>
            <button
              onClick={() => handleSort('matchScore')}
              className={`px-3 py-1 rounded-lg text-sm font-medium flex items-center space-x-1 ${
                sortBy === 'matchScore' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span>Match Score</span>
              <SortIcon field="matchScore" />
            </button>
            <button
              onClick={() => handleSort('dateAdded')}
              className={`px-3 py-1 rounded-lg text-sm font-medium flex items-center space-x-1 ${
                sortBy === 'dateAdded' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span>Date Added</span>
              <SortIcon field="dateAdded" />
            </button>
          </div>
        </div>

        {/* Candidates Grid */}
        {filteredCandidates.length === 0 ? (
          <Card>
            <CardBody>
              <div className="text-center py-12">
                <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No candidates found</h3>
                <p className="text-gray-600 mb-4">
                  {searchQuery || filterStatus !== 'all' || filterSkills.length > 0
                    ? 'Try adjusting your search or filters'
                    : 'Start by adding a candidate through the chat interface'}
                </p>
                {(!searchQuery && filterStatus === 'all' && filterSkills.length === 0) && (
                  <Button onClick={() => navigate('/chat')}>
                    Go to Chat Interface
                  </Button>
                )}
              </div>
            </CardBody>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCandidates.map((candidate, index) => (
              <Card 
                key={candidate.id} 
                hover 
                className="relative fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CardBody>
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg hover:scale-110 transition-transform duration-300">
                        {candidate.name?.charAt(0) || '?'}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{candidate.name}</h3>
                        <p className="text-sm text-gray-500">{candidate.email}</p>
                      </div>
                    </div>
                    <div className="relative">
                      <button className="p-1 hover:bg-gray-100 rounded-lg">
                        <MoreVertical className="w-5 h-5 text-gray-400" />
                      </button>
                    </div>
                  </div>

                  {/* Match Score */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-gray-600">Match Score</span>
                      <span className="text-sm font-bold text-blue-600">{candidate.matchScore}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-2 rounded-full transition-all duration-1000 ease-out shadow-sm"
                        style={{ width: `${candidate.matchScore}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="w-4 h-4 mr-2" />
                      {candidate.location}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Briefcase className="w-4 h-4 mr-2" />
                      {candidate.experience}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(candidate.dateAdded).toLocaleDateString()}
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {candidate.skills?.slice(0, 3).map((skill, idx) => (
                        <SkillTag key={idx} skill={skill} size="sm" variant="secondary" />
                      ))}
                      {candidate.skills?.length > 3 && (
                        <span className="text-xs text-gray-500 px-2 py-1">
                          +{candidate.skills.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      candidate.status === 'Active' ? 'bg-green-100 text-green-700' :
                      candidate.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {candidate.status}
                    </span>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleViewCandidate(candidate)}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        aria-label="View candidate"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteCandidate(candidate.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        aria-label="Delete candidate"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default DashboardPage

