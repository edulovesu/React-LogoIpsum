import { useState } from 'react'
import HomePage from './pages/HomePage'
import PropertyPage from './pages/PropertyPage'

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [selectedImage, setSelectedImage] = useState(null)

  const handleSelectHouse = (imageSrc) => {
    setSelectedImage(imageSrc)
    setCurrentPage('property')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleGoHome = () => {
    setCurrentPage('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div>
      {currentPage === 'home' && (
        <HomePage onSelectHouse={handleSelectHouse} />
      )}
      {currentPage === 'property' && (
        <PropertyPage selectedImage={selectedImage} onGoHome={handleGoHome} />
      )}
    </div>
  )
}
