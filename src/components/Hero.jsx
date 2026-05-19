import Navbar from './Navbar'

export default function Hero({ onViewListings }) {
  return (
    <header
      className="bg-cover bg-center bg-no-repeat min-h-screen relative"
      style={{ backgroundImage: "url('images/house.png')", marginBottom: 'clamp(3.75rem, 12vw, 9.375rem)' }}
    >
      <Navbar />

      {/* Hero Text */}
      <div className="text-white px-5 md:px-16 pt-20 md:pt-36">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5 max-w-xs">
          Beautiful homes made for you
        </h1>
        <p className="max-w-[15rem] leading-relaxed font-light text-sm md:text-base">
          in aculis quidem se esse admonere interesse enim maxime placeat, facere possimus, omnis
          Et quidem faciunt, ut labore et accurate disserendum et harum quidem exercitus quid.
        </p>
      </div>

      {/* Bottom Banner */}
      <div className="flex justify-center mt-16 md:mt-32 lg:mt-40">
        <div
          className="bg-white w-3/4 max-w-4xl px-5 py-6 md:px-10 md:py-10 text-xl md:text-3xl font-semibold shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
          onClick={onViewListings}
        >
          see all listings{' '}
          <span className="text-yellow-400 text-4xl font-medium">→</span>
        </div>
      </div>
    </header>
  )
}
