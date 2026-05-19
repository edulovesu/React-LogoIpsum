export default function About() {
  return (
    <section className="flex flex-wrap bg-white overflow-hidden">
      {/* Image */}
      <div className="flex-1 basis-80 min-h-[18.75rem]">
        <img
          src="images/Content Image large (1).png"
          alt="About"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Text */}
      <div className="flex-1 basis-80 px-5 py-10 md:px-16 md:py-16 flex flex-col justify-center gap-5">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold max-w-lg">
          <span className="border-t-[3px] border-[#6e4a02] rounded-sm">You're in</span> good hands
        </h2>
        <p className="text-[#555] leading-relaxed max-w-xs text-sm md:text-base">
          Torquatos nostros? quos dolores eos, qui dolorem ipsum per se texit, ne ferae quidem se
          repellere, idque instituit docere sic: omne animal, simul atque integre iudicante itaque
          aiunt hanc quasi involuta aperiri, altera occulta quaedam et voluptatem accusantium doloremque.
        </p>
        <div className="cursor-pointer w-fit">
          <img src="images/Group 6.svg" alt="Learn more" />
        </div>
      </div>
    </section>
  )
}
