const HotelEmail = () => {
    return (
        <div className="bg-[#fafafa] py-2">
            <div className="bg-[#fafafa] flex flex-col items-center mt-20 w-[70%] mx-auto mb-20">
                <h1 className="text-3xl font-bold text-center">Special Hotel Deals and Offers</h1>
                <p className="text-gray-600 text-center mt-4">Enter your email address to receive secret hotels deals</p>

                <div className="flex items-center justify-center space-x-4 mt-10">
                    <input placeholder="Enter your email address" className="border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Subscribe</button>
                </div>
            </div>
            </div>
        
    )
}

export default HotelEmail;