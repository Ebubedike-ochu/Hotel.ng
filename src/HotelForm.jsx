import lock from "./assets/lock.svg"

const HotelForm = () => {
    return <div className="bg-[#084482]">
        <div className="flex justify-center items-center w-[70%] py-4  mx-auto">
            <img src={lock} className="w-[50px]" />
            <div className="  space-x-4 ">
                <h2 className="text-[#f1f1f1]  font-bold text-center ">Enter your email address to unlock hotel deals</h2>
                <p className="text-[#00aeff]">Sign up to start receiving exclusive offers</p>
            </div> 
            
        </div> 
    </div> 
} 

export default HotelForm;  