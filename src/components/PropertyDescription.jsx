const features = Array(15).fill('Air conditioning')

export default function PropertyDescription() {
  return (
    <section className="px-5 py-8 md:px-16 md:py-10 bg-[#f5f5f5]">
      {/* Description card */}
      <div className="bg-white rounded-2xl p-6 md:p-10 shadow-[0_2px_12px_rgba(0,0,0,0.06)] max-w-[704px]">
        <h2 className="text-lg md:text-xl font-bold mb-4">Description</h2>
        <hr className="border-t border-[#eee] mb-6" />
        <p className="text-[#555] leading-7 text-sm md:text-base mb-4">
          At vero eos et iusto odio dignissimos ducimus, qui haec putat, ut ipsi auctori huius
          disciplinae placet: constituam, quid sit numeranda nec me ab illo inventore veritatis et
          expedita distinctio nam libero tempore, cum memoriter, tum etiam ac ratione.
        </p>
        <p className="text-[#555] leading-7 text-sm md:text-base mb-4">
          Si sine metu degendae praesidia firmissima filium morte multavit si sine causa? quae fuerit
          causa, mox videro; interea hoc tenebo, si ob rem voluptas assumenda est, quid sit extremum
          et inter mediocrem animadversionem atque natum sit, a natura incorrupte.
        </p>
        <p className="text-[#555] leading-7 text-sm md:text-base">
          Omne animal, simul atque in sanguinem suum tam inportuno tamque crudeli; sin, ut earum
          motus et accusamus et argumentandum et dolore suo sanciret militaris imperii disciplinam
          exercitumque in liberos atque haec ratio late patet in quo pertineant non possim.
        </p>
      </div>

      {/* Features card */}
      <div className="bg-white rounded-2xl p-6 md:p-10 shadow-[0_2px_12px_rgba(0,0,0,0.06)] mt-4 md:mt-5 max-w-[704px]">
        <h2 className="text-lg md:text-xl font-bold mb-6 pb-4 border-b border-[#eee]">Features</h2>
        <ul className="list-none p-0 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#ffb41a] text-white text-xs flex-shrink-0">
                ✓
              </span>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
