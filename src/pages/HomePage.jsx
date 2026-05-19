import Hero from '../components/Hero'
import About from '../components/About'
import SearchSection from '../components/SearchSection'
import ListingsGrid from '../components/ListingsGrid'
import AboutReversed from '../components/AboutReversed'
import GoldenCTA from '../components/GoldenCTA'
import Testimonials from '../components/Testimonials'
import Footer from '../components/Footer'

export default function HomePage({ onSelectHouse }) {
  const scrollToListings = () => {
    document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div>
      <Hero onViewListings={scrollToListings} />
      <About />
      <SearchSection />
      <div id="listings">
        <ListingsGrid onSelectHouse={onSelectHouse} />
      </div>
      <AboutReversed />
      <GoldenCTA />
      <Testimonials />
      <Footer />
    </div>
  )
}
