const Hero = () => {
  return (
    <section className="relative min-h-[40vh] flex items-end justify-center pb-8 pt-32 px-6">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-zinc-950" />
      
      <div className="relative z-10 text-center">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-light tracking-[0.1em] text-white/90">
          THRIVE BETTER
        </h1>
      </div>
    </section>
  )
}

export default Hero
