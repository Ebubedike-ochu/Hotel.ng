import google from "./assets/google.png";
import apple from "./assets/apple.png";
import appImage from "./assets/appImage.png";
const HotelApp = () => {
    return <div className="bg-[#eff8fb]">
        <div className=" flex justify-center items-center   text-[#00aeff] text-center py-8 w-[70%] mx-auto rounded-lg mt-20 ">
            <img src={appImage} />
            <div className="font-bold ">
                <div>
                    <h1 className="text-5xl  ml-10 font-bold mt-6">Get the Hotels.ng app</h1>
                <h1 className="text-[#4f4f4f] text-5xl  ml-10 font-bold mt-6">Download the hotels.ng app and book a hotel instantly</h1>
                </div>
                
                
                <p className="text-[#4f4f4f] ">Book your hotel instantly with our Android and iOS Apps.</p>
                <div className="flex justify-center items-center space-x-6 mt-10">

                    <img src={google} className="w-[250px]" />
                    <img src={apple} className="w-[250px]" />
                </div>
                </div>

            </div>
        </div>


    
}

export default HotelApp;