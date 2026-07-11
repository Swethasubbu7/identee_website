import "./index.css";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Collections from "./sections/Collections";
import WhyChoose from "./sections/WhyChoose";
import BestSellers from "./sections/BestSellers";
import About from "./sections/About";
import Customize from "./sections/Customize";
import InstagramGallery from "./sections/InstagramGallery";
import Newsletter from "./sections/Newsletter";
import Footer from "./components/Footer";
import FloatingSocial from "./components/FloattingSocial";

export default function App() {
  return (
    <div className="bg-paper">
      <Navbar />
      <Hero />
      <Collections />
      <WhyChoose />
      <BestSellers />
      <About />
      <Customize />
      <InstagramGallery />
      <Newsletter />
      <Footer />
      <FloatingSocial />
    </div>
  );
}
