import CustomerReviewsSection from "@/components/CustomerReviewsSection";
import FeaturedCreatorsSection from "@/components/FeaturedCreatorsSection";
import FeaturedProductsSection from "@/components/FeaturedProductsSection";
import HeroSection from "@/components/HeroSection";
import RecentlyAddedProductsSection from "@/components/RecentlyAddedProductsSection";
import TrendingProductsSection from "@/components/TrendingProductsSection";
import WhyChoosePixelMartSection from "@/components/WhyChoosePixelMartSection";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturedProductsSection />
      <TrendingProductsSection />
      <FeaturedCreatorsSection />
      <RecentlyAddedProductsSection />
      <WhyChoosePixelMartSection />
      <CustomerReviewsSection />
    </div>
  );
}
