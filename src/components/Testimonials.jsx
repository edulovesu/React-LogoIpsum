export default function Testimonials() {
  return (
    <section className="flex justify-center items-stretch text-center px-5 py-10 md:px-16 md:py-16">
      <div className="grid justify-center items-center w-full">
        {/* Golden line */}
        <div className="mx-auto mb-4">
          <img src="images/golden-line2.png" alt="Golden Line" />
        </div>

        {/* Quote */}
        <p className="w-full max-w-xs mx-auto font-bold text-lg md:text-xl text-center leading-snug mb-8">
          "Certe, inquam, pertinax non existimant oportere exquisitis rationibus conquisitis de quo
          enim ipsam. Torquem detraxit hosti et quidem faciunt, ut aut."
        </p>

        {/* People */}
        <div className="flex justify-center gap-5 mt-4 flex-wrap">
          <div><img src="images/larapic.png" alt="Person" /></div>
          <div><img src="images/larapic2.png" alt="Person" /></div>
          <div><img src="images/larapic.png" alt="Person" /></div>
        </div>
      </div>
    </section>
  )
}
