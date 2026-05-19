export default function GoldenCTA() {
  return (
    <section
      className="bg-cover bg-center bg-no-repeat text-white px-5 py-20 md:px-16 md:py-32"
      style={{ backgroundImage: "url('images/goldenbgc.png')" }}
    >
      <div className="ml-5 md:ml-24 mb-4">
        <img src="images/Group 7.png" alt="golden line" />
      </div>
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-4">
        You're in good hands
      </h2>
      <div className="flex flex-col items-start md:items-center gap-1 max-w-xs mx-auto">
        <p className="text-[#555] leading-relaxed text-sm md:text-base">
          Torquatos nostros? quos dolores eos, qui dolorem ipsum per se texit, ne ferae quidem se
          repellere, idque instituit docere sic: omne animal, simul atque integre iudicante itaque
          aiunt hanc quasi involuta aperiri, altera occulta quaedam et voluptatem accusantium doloremque.
        </p>
        <div className="cursor-pointer w-fit mt-2">
          <img src="images/learnmore2.svg" alt="Learn more" />
        </div>
      </div>
    </section>
  )
}
