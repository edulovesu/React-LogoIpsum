import PropertyNavbar from '../components/PropertyNavbar'
import PropertyGallery from '../components/PropertyGallery'
import AgentContactForm from '../components/AgentContactForm'
import PropertyDescription from '../components/PropertyDescription'
import SimilarListings from '../components/SimilarListings'
import Footer from '../components/Footer'

export default function PropertyPage({ selectedImage }) {
  return (
    <div>
      <PropertyNavbar
        title="Modern House"
        address="3002 Foster Ave, Brooklyn, NY 11210, USA"
        price="$450,000"
        pricePerSqft="$2,800/sq ft"
      />

      {/* Main property section */}
      <section className="px-5 py-8 md:px-16 md:py-10 bg-[#f5f5f5]">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <PropertyGallery mainImage={selectedImage} />
          <AgentContactForm />
        </div>
      </section>

      <PropertyDescription />
      <SimilarListings />
      <Footer />
    </div>
  )
}
