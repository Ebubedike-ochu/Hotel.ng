import bbcm from "./assets/bbcm.png"
import forbesM from "./assets/forbesM.png"
import newsweek from "./assets/newsweek.png"
import webafrica from "./assets/webafrica.png"

const HotelFeatures = () => {
    return <div>
            <div className="flex flex-col justify-center items-center text-[#4f4f4f] mt-5  w-[70%] mx-auto mb-20">
            <h1 className="text-3xl font-bold">We've been featured in</h1>
            <div className="flex gap-4 mt-10 mb-10">
                <img src={bbcm} className="w-64 h-16 object-contain" />
                <img src={forbesM} className="w-64 h-16 object-contain" />
                <img src={newsweek} className="w-64 h-16 object-contain" />
                <img src={webafrica} className="w-64 h-16 object-contain" />
            </div>
            <h1 className="text-3xl font-bold mt-6 mb-10">Get More Bookings for Your Hotel</h1>
            <p>Find out why over 13,137 hotels managers trust Hotels.ng</p>
            <button className="bg-[#00aeff] text-white py-2 px-4 rounded-lg mt-4">Add your Hotel</button>
        </div>


            </div>
            

   
}

export default HotelFeatures;