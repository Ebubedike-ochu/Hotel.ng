import lock from "./assets/lock.svg"

const HotelForm = () => {
    return <div className="bg-[#084482] ">
       
        <div className="flex justify-center mx-auto  p-2  space-x-2  items-center w-[50%] py-2 ">

            <img src={lock} className="w-[50px] bg-white rounded-full p-2 text-red" />

            <div className="  flex flex-col justify-end pr-4 items-center">
                <h2 className="text-[#f1f1f1]  font-bold  ">Enter your email address to unlock hotel deals</h2>
                <p className="text-[#00aeff]">Sign up to start receiving exclusive offers</p>
            </div> 
       
          <div className=" flex justify-center items-center  py-4  mx-auto">
            <input placeholder="Enter your email address" className="border-2 border-gray-300 b-r py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-tl-lg rounded-bl-lg" />
            <button className="bg-[#00aeff] hover:bg-[#084482] text-white font-bold py-2 px-8 border-2 border-[#00aeff] rounded-tr-lg rounded-br-lg">Subscribe</button>
         </div>
          </div> 

    </div> 
} 

export default HotelForm;  