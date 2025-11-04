import { useState } from 'react'
import PermissionForm from './components/PermissionForm'
import PermissionLetter from './components/PermissionLetter'

function App() {
  const [formData, setFormData] = useState(null)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleFormSubmit = (data) => {
    setFormData(data)
    setIsSubmitted(true)
  }

  const handleEdit = () => {
    setIsSubmitted(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-indigo-800 mb-2">
            Permission Letter Generator
          </h1>
          <p className="text-gray-600">
            Fill out the form to generate a professional permission letter
          </p>
        </header>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {!isSubmitted ? (
            <PermissionForm onSubmit={handleFormSubmit} />
          ) : (
            <PermissionLetter formData={formData} onEdit={handleEdit} />
          )}
        </div>

        {/* Footer */}
        <footer className="text-center mt-10 text-gray-500 text-sm">
          <p>Permission Letter Generator &copy; 2023</p>
        </footer>
      </div>
    </div>
  )
}

export default App