import { Facebook, Twitter, Instagram } from 'lucide-react'

const footerColumns = [
  { heading: 'Column Heading', links: ['Link goes here', 'Link goes here', 'Link goes here', 'Link goes here'] },
  { heading: 'Column Heading', links: ['Link goes here', 'Link goes here', 'Link goes here', 'Link goes here'] },
  { heading: 'Column Heading', links: ['Link goes here', 'Link goes here', 'Link goes here', 'Link goes here'] },
]

export default function Footer() {
  return (
    <section
      className="bg-cover bg-center bg-no-repeat text-white px-5 py-10 md:px-16 md:py-16"
      style={{ backgroundImage: "url('images/goldenbgc.png')" }}
    >
      {/* Top CTA row */}
      <div className="flex flex-wrap justify-between items-center gap-5 pb-8 md:pb-10 mb-8 md:mb-10 border-b border-white/20">
        <div className="text-2xl md:text-4xl font-semibold">
          Make your dreams a <span className="text-orange-400">reality</span>
        </div>
        <div className="cursor-pointer">
          <img src="images/workwithus.svg" alt="Work with us" />
        </div>
      </div>

      {/* Columns */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
        {/* Logo + social */}
        <div className="flex flex-col gap-5 col-span-2 md:col-span-1">
          <div><img src="images/logoipsum1.png" alt="LogoIpsum" /></div>
          <div className="flex gap-4 text-white/70">
            <span className="cursor-pointer hover:text-white transition-colors"><Facebook size={20} /></span>
            <span className="cursor-pointer hover:text-white transition-colors"><Twitter size={20} /></span>
            <span className="cursor-pointer hover:text-white transition-colors"><Instagram size={20} /></span>
          </div>
        </div>

        {/* Link Columns */}
        {footerColumns.map((col, i) => (
          <div key={i}>
            <div className="font-bold mb-4 text-white text-sm md:text-base">{col.heading}</div>
            {col.links.map((link, j) => (
              <div key={j} className="text-white/60 mb-2.5 text-sm cursor-pointer hover:text-white/90 transition-colors">
                {link}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
