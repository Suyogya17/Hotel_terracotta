import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Rooms from "../components/Rooms";
import Gallery from "../components/Gallery";
import BookingForm from "../components/BookingForm";
import Footer from "../components/Footer";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Rooms />
      <Gallery />
      <BookingForm />
      <Contact />
      <Footer />
 
    </>
  );
}