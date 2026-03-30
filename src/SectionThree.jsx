const SectionThree = () => {
    return (
        <div>
            <div className="mt-[10rem] flex flex-col justify-center  mb-[5rem]">
                <div>
                    <h1 className="flex justify-center  text-black text-3xl font-bold">Suggested Destinations in Nigeria</h1>
                  <h4 className="flex justify-center  text-black text-3xl ">Below are the most popular travel destinations in Nigeria</h4>
                </div>
                 
                 <div className=" flex justify-center space-x-4 mt-[2rem]">
                    <div className="flex flex-col border-[#00aeff] border-2 p-4 rounded-lg items-center">
                        <h3>Hotels in</h3>
                         <h2 className="text-[#00aeff]">Lagos</h2>
                        <p>3,650 hotels</p>
                    </div>
                    <div className="flex flex-col border-[#00aeff]  border-2 p-4 rounded-lg items-center  ">
                        <h2 className="text-[#00aeff]">Hotels in</h2>
                         <h2 className="text-[#00aeff]"> Abuja</h2>
                        <p>1,200 hotels</p>
                    </div>
                    <div className="flex flex-col border-[#00aeff] border-2 p-4 rounded-lg items-center ">
                        <h3>Hotels in</h3>
                        <h2 className="text-[#00aeff]">Port Harcourt</h2>
                        <p>800 hotels</p>
                    </div>
                    <div className="flex flex-col border-[#00aeff]  border-2 p-4 rounded-lg items-center ">
                        <h3>Hotels in</h3>
                         <h2 className="text-[#00aeff]">Enugu</h2>
                        <p>600 hotels</p>
                    </div>
                    <div className="flex flex-col border-[#00aeff]  border-2 p-4 rounded-lg items-center">
                        <h3>Hotels in</h3>
                         <h2 className="text-[#00aeff]">Ibadan</h2>
                        <p>1,000 hotels</p>
                    </div>
                    <div className="flex flex-col border-[#00aeff]  border-2 p-4 rounded-lg items-center">
                        <h3>Hotels in</h3>
                         <h2 className="text-[#00aeff]">Benin City</h2>
                        <p>500 hotels</p>
                    </div>
                 </div>
            </div>
           
        </div>
    )
}

export default SectionThree;