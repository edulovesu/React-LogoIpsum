import { useState } from 'react'

const thumbnails = [
  'images/pic0.png',
  'images/pic1.png',
  'images/pic2.png',
  'images/pic3.png',
  'images/pic4.png',
  'images/pic5.png',
  'images/pic6.png',
]

export default function PropertyGallery({ mainImage }) {
  const [selected, setSelected] = useState(mainImage || 'images/Property House.png')

  return (
    <div className="flex-1 basis-96 min-w-0">
      <img
        src={selected}
        alt="Property"
        className="w-full rounded-xl block"
      />
      <div className="flex gap-2 mt-3 flex-wrap">
        {thumbnails.map((thumb, i) => (
          <div
            key={i}
            className={`w-16 h-12 md:w-20 md:h-14 rounded-md cursor-pointer overflow-hidden bg-gray-200 border-2 transition-colors ${selected === thumb ? 'border-[#ffb41a]' : 'border-transparent'}`}
            onClick={() => setSelected(thumb)}
          >
            <img src={thumb} alt={`thumb ${i}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  )
}
