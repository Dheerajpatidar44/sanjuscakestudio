import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import PopularCakes from "./components/PopularCakes";
import CustomCakeBanner from "./components/CustomCakeBanner";
import VideoShowcase from "./components/VideoShowcase";
import OrderProcess from "./components/OrderProcess";
import Gallery from "./components/Gallery";
import CTABanner from "./components/CTABanner";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
                {/* <VideoShowcase /> */}

        <Categories />
        <PopularCakes />
        <CustomCakeBanner />
        <OrderProcess />
        <Gallery />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
