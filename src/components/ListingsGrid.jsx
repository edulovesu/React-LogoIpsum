import PropertyCard from './PropertyCard'

const houses = [
  { src: 'images/House 1.png', alt: 'House 1' },
  { src: 'images/House 2.png', alt: 'House 2' },
  { src: 'images/House 3.png', alt: 'House 3' },
  { src: 'images/House 4.png', alt: 'House 4' },
  { src: 'images/House 5.png', alt: 'House 5' },
  { src: 'images/House 6.png', alt: 'House 6' },
]

export default function ListingsGrid({ onSelectHouse }) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-5 py-10 md:px-16 md:py-16">
      {houses.map((house, i) => (
        <PropertyCard
          key={i}
          image={house.src}
          alt={house.alt}
          onClick={() => onSelectHouse(house.src)}
        />
      ))}
    </section>
  )
}
