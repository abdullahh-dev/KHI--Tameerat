import HeroSection from './HeroSection';
import ServicesSection from './ServicesSection';
import ProcessSection from './ProcessSection';
import WhyChooseUs from './WhyChooseUs';
import FeaturedProjects from './FeaturedProjects';
import GallerySection from './GallerySection';
import Marquee from '../../components/ui/Marquee';
import CtaBand from '../../components/ui/CtaBand';

function Home() {
  return (
    <>
      <HeroSection />
      <Marquee />
      <ServicesSection />
      <ProcessSection />
      <WhyChooseUs />
      <FeaturedProjects />
      <GallerySection />
      <CtaBand />
    </>
  );
}

export default Home;
