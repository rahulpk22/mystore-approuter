import HeroBanner from "./components/banner/HeroBanner";
import Categories from "./components/category/Categories";
import FeaturedProducts from "./components/featured/FeaturedProducts";
import Offers from "./components/offer/Offers";
import Footer from "./components/footer/Footer";
import PromoCarousel from "./components/carousel/PromoCarousel";

export default function Home() {
  return (
    <>
      <HeroBanner />
      
      <PromoCarousel/>

      <Categories />

      <FeaturedProducts />

      <Offers />

      
    </>
  );
}