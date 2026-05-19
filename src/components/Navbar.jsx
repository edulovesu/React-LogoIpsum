import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="flex items-center justify-between gap-4 px-5 py-5 md:px-16 md:py-7 flex-wrap relative">
      {/* Logo */}
      <div className="text-white font-bold text-xl">
        <img src="images/logoipsum1.png" alt="Logo Ipsum" />
      </div>

      {/* Desktop Nav Links */}
      <ul className="hidden md:flex gap-6 list-none m-0 p-0">
        {['Nav Link', 'Nav Link', 'Nav Link', 'Nav Link'].map((link, i) => (
          <li key={i}>
            <a href="#" className="text-white font-medium no-underline text-sm hover:opacity-80 transition-opacity">
              {link}
            </a>
          </li>
        ))}
      </ul>

      {/* Work With Us Button */}
      <div className="hidden md:block cursor-pointer">
        <img src="images/workwithus.svg" alt="Work with us" />
      </div>

      {/* Mobile hamburger */}
      <button
        className="md:hidden text-white ml-auto"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="w-full md:hidden flex flex-col gap-3 pb-4">
          {['Nav Link', 'Nav Link', 'Nav Link', 'Nav Link'].map((link, i) => (
            <a key={i} href="#" className="text-white font-medium no-underline text-base hover:opacity-80 transition-opacity">
              {link}
            </a>
          ))}
          <div className="cursor-pointer mt-2">
            <img src="images/workwithus.svg" alt="Work with us" />
          </div>
        </div>
      )}
    </nav>
  )
}
