import homepage from "./assets/homepage.png"; 

const SectionTwo = () => {
  return (
    <div>

      <div
        className="relative h-[500px] bg-cover bg-center"
        style={{ backgroundImage: `url(${homepage})` }}
      >

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative z-10 text-white flex flex-col items-center justify-center h-full space-y-6">

          <h1 className="text-3xl font-bold">Find and book hotels in Nigeria.</h1>
                    <p>Discover the best hotels for your next trip!</p>

          <div className="bg-white flex justify-center items-center w-[55%] h-32 mt-[50%] space-x-3 p-4  translate-y-[210px] shadow-lg">

            <div className="border-2 border-gray-300  px-2 w-[50%] rounded-lg py-1">
              <input placeholder="Search for a city or particular hotel" className="" />
            </div>

            <div className="border-2 border-gray-300 rounded-lg  px-2 py-1">
              <input placeholder="Check-in" />
            </div>

            <div className="bg-[#00aeff] py-2 px-4 rounded-2xl text-white">
              <button>Find Hotel</button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default SectionTwo;