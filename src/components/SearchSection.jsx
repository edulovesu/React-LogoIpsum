import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const searchItems = ['Looking for', 'Location', 'Property Type', 'Price']

export default function SearchSection() {
  const [activeDropdown, setActiveDropdown] = useState(null)

  const toggleDropdown = (idx) => {
    setActiveDropdown(activeDropdown === idx ? null : idx)
  }

  return (
    <section className="bg-[#f5f5f5] px-5 py-10 md:px-16 md:py-16">
      <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-6">
        <span className="border-t-[3px] border-[#6e4a02] rounded-sm">Find your </span> next place to live
      </h3>

      <div className="flex flex-wrap border border-[#ddd] rounded-2xl overflow-hidden w-full max-w-3xl bg-white shadow-md">
        {searchItems.map((item, i) => (
          <div
            key={i}
            className="flex items-center justify-between flex-1 basis-30 gap-2 px-4 py-4 md:px-7 md:py-5 cursor-pointer font-medium text-sm md:text-base border-r border-[#eee] last:border-r-0 hover:bg-[#f5f5f5] transition-colors relative select-none"
            onClick={() => toggleDropdown(i)}
          >
            <span>{item}</span>
            <ChevronDown
              size={16}
              className={`transition-transform duration-200 ${activeDropdown === i ? 'rotate-180' : ''}`}
            />
            {activeDropdown === i && (
              <div className="absolute top-full left-0 w-48 bg-white shadow-lg rounded-xl border border-[#eee] z-10 p-2">
                {['Option 1', 'Option 2', 'Option 3'].map((opt, j) => (
                  <div key={j} className="px-3 py-2 text-sm hover:bg-[#f5f5f5] rounded-lg cursor-pointer">
                    {opt}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
