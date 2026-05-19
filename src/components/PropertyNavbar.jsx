import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function PropertyNavbar({ title, address, price, pricePerSqft }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      className="bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('images/goldenbgc.png')" }}
    >
      {/* Nav row */}
      <div className="border-b border-white/20">
        <nav className="flex items-center justify-between gap-4 px-5 py-5 md:px-16 md:py-7 flex-wrap">
          <div className="text-white font-bold">
            <img src="images/logoipsum1.png" alt="Logo Ipsum" />
          </div>
          <ul className="hidden md:flex gap-6 list-none m-0 p-0">
            {['Nav Link', 'Nav Link', 'Nav Link', 'Nav Link'].map((link, i) => (
              <li key={i}>
                <a href="#" className="text-white font-medium no-underline text-sm hover:opacity-80 transition-opacity">
                  {link}
                </a>
              </li>
            ))}
          </ul>
          <div className="hidden md:block cursor-pointer">
            <img src="images/workwithus.svg" alt="Work with us" />
          </div>
          <button className="md:hidden text-white ml-auto" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          {menuOpen && (
            <div className="w-full md:hidden flex flex-col gap-3 pb-4">
              {['Nav Link', 'Nav Link', 'Nav Link', 'Nav Link'].map((link, i) => (
                <a key={i} href="#" className="text-white font-medium no-underline hover:opacity-80">{link}</a>
              ))}
            </div>
          )}
        </nav>
      </div>

      {/* Property info row */}
      <div className="px-5 py-5 md:px-16 md:py-7 border-t border-white/20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 text-white">
          <div>
            <h2 className="text-xl md:text-3xl font-bold mb-1">{title}</h2>
            <p className="text-white/60 text-sm">{address}</p>
          </div>
          <div className="md:text-right">
            <h2 className="text-xl md:text-3xl font-bold mb-1">{price}</h2>
            <p className="text-white/60 text-sm">{pricePerSqft}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
