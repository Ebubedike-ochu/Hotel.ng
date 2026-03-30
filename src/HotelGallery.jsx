import lagos from "./assets/lagos.png";
import abuja from "./assets/abuja.png";
import calabar from "./assets/calabar.png";
import port from "./assets/port.jpg";
import owerri from "./assets/owerri.jpg";
import uyo from "./assets/uyo.jpg";

const hotels = [
  { img: lagos, name: "Lagos Hotels" },
  { img: abuja, name: "Abuja Hotels" },
  { img: calabar, name: "Calabar Hotels" },
  { img: port, name: "Port Hotels" },
  { img: owerri, name: "Owerri Hotels" },
  { img: uyo, name: "Uyo Hotels" },
];

const HotelGallery = () => {
  return (
    <div className="flex flex-col items-center mt-20 w-[70%] mx-auto">

      {/* Title */}
      <div className="text-center mb-8">
        <h1 className="text-2xl text-[#4f4f4f] font-bold">
          Popular cities with Hotels.ng travellers
        </h1>
        <p className="text-[#4f4f4f] ">
          See the top destinations people are traveling to
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-6 w-[80%]">

        {hotels.map((hotel, index) => (
          <div
            key={index}
            className="relative rounded-lg overflow-hidden shadow-lg group"
          >

            {/* Image */}
            <img
              src={hotel.img}
              className="w-full h-48 object-cover"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/30"></div>

            {/* Hero Text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <h2 className="text-white text-xl font-bold z-10">
                {hotel.name}
              </h2>
            </div>

            {/* Sliding Overlay */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 
              bg-gradient-to-t from-black/80 to-transparent
              translate-y-full group-hover:translate-y-0
              transition-all duration-500 ease-out
              flex items-end p-4">

              <p className="text-white text-sm">
                ₦45,000 / night
              </p>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default HotelGallery;