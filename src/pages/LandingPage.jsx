import { Link } from 'react-router-dom'
import { MessageSquare, Users, FileText, Zap, Shield, Globe, ArrowRight, Check } from 'lucide-react'
import Button from '../components/ui/Button'
import Card, { CardBody } from '../components/ui/Card'

const LandingPage = () => {
  const features = [
    {
      icon: MessageSquare,
      title: 'Conversational AI',
      description: 'Natural language interface for seamless candidate interactions',
      color: 'blue',
    },
    {
      icon: Users,
      title: 'LinkedIn Integration',
      description: 'Automatically retrieve candidate information from LinkedIn profiles',
      color: 'purple',
    },
    {
      icon: FileText,
      title: 'Resume Parsing',
      description: 'Intelligent extraction of skills, experience, and qualifications',
      color: 'green',
    },
    {
      icon: Zap,
      title: 'Auto-Fill Forms',
      description: 'Automatically populate HR forms with extracted candidate data',
      color: 'yellow',
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Enterprise-grade security for sensitive candidate information',
      color: 'red',
    },
    {
      icon: Globe,
      title: 'Accessible Design',
      description: 'WCAG compliant interface with full keyboard navigation',
      color: 'indigo',
    },
  ]

  const benefits = [
    'Reduce manual data entry by 90%',
    'Process candidates 5x faster',
    'Improve data accuracy and consistency',
    'Enhanced candidate experience',
    'Seamless integration with existing HR systems',
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 fade-in-delay-1">
              Intelligent Candidate
              <span className="block gradient-text mt-2">
                Profiling Platform
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 fade-in-delay-2">
              Empower your HR team with AI-powered candidate processing. Automatically extract, 
              parse, and organize candidate information from LinkedIn and resumes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-delay-3">
              <Link to="/chat">
                <Button size="lg" className="text-lg px-8 py-4 btn-smooth group">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5 inline group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="outline" size="lg" className="text-lg px-8 py-4 btn-smooth">
                  View Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to streamline your candidate processing workflow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              const colorClasses = {
                blue: 'bg-gradient-to-br from-blue-100 to-blue-200 text-blue-600',
                purple: 'bg-gradient-to-br from-purple-100 to-purple-200 text-purple-600',
                green: 'bg-gradient-to-br from-green-100 to-green-200 text-green-600',
                yellow: 'bg-gradient-to-br from-yellow-100 to-yellow-200 text-yellow-600',
                red: 'bg-gradient-to-br from-red-100 to-red-200 text-red-600',
                indigo: 'bg-gradient-to-br from-indigo-100 to-indigo-200 text-indigo-600',
              }
              
              return (
                <Card 
                  key={index} 
                  hover 
                  className={`h-full fade-in-delay-${index % 3 + 1} group`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardBody>
                    <div className={`w-12 h-12 ${colorClasses[feature.color]} rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardBody>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Transform Your Recruitment Process
              </h2>
              <p className="text-xl text-blue-100 mb-8">
                Experience the future of candidate processing with our intelligent platform
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-white rounded-full flex items-center justify-center mt-0.5">
                      <Check className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-lg text-white">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl shadow-2xl p-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <span className="text-gray-700 font-medium">Time Saved</span>
                  <span className="text-2xl font-bold text-blue-600">90%</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                  <span className="text-gray-700 font-medium">Processing Speed</span>
                  <span className="text-2xl font-bold text-purple-600">5x Faster</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <span className="text-gray-700 font-medium">Accuracy</span>
                  <span className="text-2xl font-bold text-green-600">99%+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of HR professionals who are transforming their recruitment process
          </p>
          <Link to="/chat">
            <Button size="lg" className="text-lg px-8 py-4">
              Start Processing Candidates
              <ArrowRight className="ml-2 w-5 h-5 inline" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default LandingPage


