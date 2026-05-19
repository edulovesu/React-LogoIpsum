export default function PropertyCard({ image, alt, onClick }) {
  return (
    <div
      className="cursor-pointer overflow-hidden rounded-xl hover:shadow-xl transition-shadow duration-300"
      onClick={onClick}
    >
      <img
        src={image}
        alt={alt}
        className="w-full h-full object-cover block"
      />
    </div>
  )
}
