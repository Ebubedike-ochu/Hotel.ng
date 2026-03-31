import whatsapp from './assets/whatsapp.png';
import contact from './assets/contact.png';
import logo from './assets/logo.png';
import user from './assets/user.png';
import nigeria from './assets/nigeria.png';

const Header = () => {
  return (
    <div>
      {/* Header Section */}
      <header className="bg-[#00aeff] text-white px-4">
        <div className="w-[80%] flex justify-between mx-auto items-center">

          {/* Logo */}
          <div>
            <img src={logo} alt="Logo" className="w-[100px]" />
          </div>

          {/* Right Section */}
          <div className="flex items-center">

            {/* WhatsApp */}
            <div className="px-3 border-r border-white">
              <img src={whatsapp} alt="" className="w-[50px]" />
            </div>

            {/* Contact */}
            <div className="px-3 border-r border-white">
              <div className="flex space-x-2 bg-[#084482] px-3 py-1 rounded-[50px] items-center">
                <img src={contact} alt="" className="rounded-full w-[30px]" />

                <div className="flex flex-col">
                  <div className="text-[#00aeff] text-sm">
                    You can call us to book your hotel
                  </div>

                  <div className="flex items-center space-x-2">
                    <div className="text-sm">+234 814 880 8800</div>
                    <i className="fa fa-chevron-down"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Account Section */}
            <div className='px-3 border-r border-white'>
                 <img src={nigeria} alt="" className="w-[90px]" />
            </div>
              

            <div className="px-3 flex items-center space-x-2 ">

           


              <img src={user} alt="" className="w-[30px]" />
              <div>Account</div>
              <i className="fa fa-chevron-down"></i>
            </div>

          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;