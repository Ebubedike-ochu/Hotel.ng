import '@fortawesome/fontawesome-free/css/all.min.css';
import Header from "./Header"
import './App.css'
import SectionTwo from "./SectionTwo";
import SectionThree from "./SectionThree";
import HotelCard from "./HotelCard";
import HotelGallery from "./HotelGallery";
import Footer from "./Footer";
import Cities from "./Cities";
import HotelEmail from "./HotelEmail";
import HotelApp from "./HotelApp";
import HotelFeatures from "./Hotel4Features";
import HotelForm from "./HotelForm";




const App =() => {
  
  return (
    <>
      <Header />
      <SectionTwo />
      <SectionThree />
      <HotelCard />
      <HotelGallery />
      <Cities />
      <HotelEmail />
      <HotelFeatures />
      <HotelApp />
      <HotelForm />
      <Footer />
    </>
  )
};

export default App;
