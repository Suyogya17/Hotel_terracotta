export default function Gallery() {
  return (
    <section id="gallery" className="py-24">

      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold">Gallery</h2>
        <p className="text-gray-500">Explore our beautiful hotel</p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-6 px-6">

        {["g1.jpg", "g2.jpg", "g3.jpg", "g4.jpg", "g5.jpg", "g6.jpg"].map(
          (img, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl"
            >
              <img
                src={`/${img}`}
                className="hover:scale-110 transition duration-500 w-full h-full object-cover"
              />
            </div>
          )
        )}

      </div>
    </section>
  );
}