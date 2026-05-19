const similarHouses = [
  { src: 'images/House 1.png', alt: 'House 1' },
  { src: 'images/House 2.png', alt: 'House 2' },
  { src: 'images/House 3.png', alt: 'House 3' },
  { src: 'images/House 4.png', alt: 'House 4' },
]

export default function SimilarListings() {
  return (
    <section className="px-5 py-8 md:px-16 md:py-10 bg-[#f5f5f5]">
      <div>
        <div className="mb-3">
          <img src="images/goldenlin3.png" alt="Golden Line" />
        </div>
        <h2 className="text-xl md:text-2xl font-bold mb-5">Similar Listings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 mt-6">
          {similarHouses.map((house, i) => (
            <div key={i} className="rounded-xl overflow-hidden cursor-pointer hover:shadow-xl transition-shadow">
              <img src={house.src} alt={house.alt} className="w-full h-full object-cover block" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
