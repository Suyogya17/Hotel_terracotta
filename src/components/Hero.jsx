export default function Hero() {
  return (
    <section
      className="h-screen bg-cover bg-center relative"
      style={{ backgroundImage: "url('/hotel.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">

        <div className="text-center text-white max-w-2xl px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Experience Luxury <br /> at Hotel Terracotta
          </h1>

          <p className="text-lg opacity-90 mb-8">
            Where comfort meets elegance. Enjoy world-class hospitality
            and unforgettable stays.
          </p>

          <a
            href="#booking"
            className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-lg text-lg font-semibold transition"
          >
            Book Your Stay
          </a>
        </div>

      </div>
    </section>
  );
}