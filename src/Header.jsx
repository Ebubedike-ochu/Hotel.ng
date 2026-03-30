import whatsapp from './assets/whatsapp.png';
import contact from './assets/contact.png';
import logo from './assets/logo.png';
import user from './assets/user.png';
import nigeria from './assets/nigeria.png';
const Header = () => {
    return ( <div>

       {/*header section */}
         <header className="bg-[#00aeff]  text-white px-4 py-3">
            <div className=" w-[80%] flex justify-between mx-auto items-center">


           
            <div><img src={logo} alt="Logo" className='w-[100px]' /></div>
            <div className=" flex space-x-4 items-center">
                 <div><img src={whatsapp} alt="" className='w-[50px]' /></div>

                 <div className='flex space-x-2 bg-[#084482] px-2 py-1 rounded-[50px]'>
                    <img src={contact} alt='' className='rounded-[50px]' />
                
                    <div className='flex flex-col '>
                        <div className='text-[#00aeff] text-sm py-1 px-2'>You can call us to book your hotel</div>
                        <div className="flex space-x-2">
                         <div className='text-sm flex items-center'>+234 814 880 8800</div>
                          <i  className="fa fa-chevron-down"  aria-hidden="true"></i>
                          </div>
                    </div>
                 </div>
                 
            <div className="flex  items-center space-x-2 border-red-500 ">
                <img src={nigeria} className='w-[50px] ' />
                <img src={user} className='w-[30px]' />
               
                
                <div>Account</div>
                <i  className="fa fa-chevron-down"  aria-hidden="true"></i>

        
           </div>

           </div>
           </div>
           </header>

           
          
    
      </div>
    )
}

export default Header;