import { rooms } from "./data/rooms";

export default function Rooms() {
  return (
    <section id="rooms" className="py-24 bg-gray-50">

      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold">Our Rooms</h2>
        <p className="text-gray-500 mt-2">
          Choose from our luxurious and comfortable rooms
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6">

        {rooms.map((room, i) => (
          <div
            key={i}
            className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition duration-500"
          >

            <div className="overflow-hidden">
              <img
                src={room.image}
                className="h-60 w-full object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{room.name}</h3>

              <p className="text-gray-500 mb-4">{room.price}</p>

              <a
                href="#booking"
                className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg transition"
              >
                Book Now
              </a>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}