
function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">

        <div>
          <p className="text-sm tracking-[0.3em] text-stone-500 uppercase">
           Discover Something New
          </p>

          <h1 className="mt-6 text-5xl md:text-6xl font-serif leading-tight text-gray-900">
            Everything You Love,
<br />
All in <span className="italic">One Place.</span>
          </h1>

          <p className="mt-6 text-gray-500 leading-7 max-w-md">
            Explore a world of products across fashion, beauty,
technology, and everyday essentials. Find everything
you need, all in one place.
          </p>

          <button className="mt-8 bg-gray-900 text-white px-8 py-4 text-sm tracking-widest hover:bg-stone-700 transition">
            EXPLORE COLLECTION
          </button>
        </div>

        <div className="w-full aspect-video overflow-hidden bg-[#EAE3D8]">
          <img
            src="hero-market.png"
            alt="Fashion collection"
            className="w-full h-full object-contain"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;
