import florence from "./assets/florence.png";
import corinthia from "./assets/corinthia.png";
import luxol from "./assets/luxol.png";
import delta from "./assets/delta.png";
import white from "./assets/white.png";
import wave from "./assets/wave.png";

const hotels = [
  { img: florence, name: "Florence Hotel Suites", location: "Benin, Edo." },
  { img: corinthia, name: "Corinthia Hotel", location: "Luxury stay experience." },
  { img: luxol, name: "Luxol Hotel", location: "Comfort and style." },
  { img: delta, name: "Delta Continental Hotel", location: "Premium hospitality." },
  { img: white, name: "White Hotel", location: "Modern and elegant." },
  { img: wave, name: "Wave Hotel", location: "Relaxing atmosphere." },
];

const HotelCard = () => {
  return (
    <div className="flex flex-col justify-center items-center">

      {/* Title */}
      <div className="text-center mb-6">
        <h1 className="text-2xl text-[#4f4f4f] font-bold">
          Today's Top Hotel Deals
        </h1>
        <p className="text-[#4f4f4f]">
          A selection of the best hotel deals, only available today
        </p>
      </div>

      {/* Cards */}
      <div className="flex flex-wrap w-full max-w-[56%] -mx-2">

        {hotels.map((hotel, index) => (
          <div key={index} className="w-1/3 px-2 mb-6">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img
                src={hotel.img}
                alt={hotel.name}
                className="w-full h-[200px] object-cover"
              />
              <div className="p-4">
                <h2 className="text-lg font-bold text-[#00aeff]">
                  {hotel.name}
                </h2>
                <p className="text-gray-600 text-sm mt-2">
                  {hotel.location}
                </p>
              </div>
            </div>
          </div>
        ))}

      </div>

    </div>
  );
};

export default HotelCard;