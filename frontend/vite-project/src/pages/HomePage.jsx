import HeroSection from '../components/sections/HeroSection';
import SearchSection from '../components/sections/SearchSection';
import FeaturesSection from '../components/sections/FeaturesSection';
import MapSection from '../components/sections/MapSection';
import DemoSection from '../components/sections/DemoSection';
import RetailersSection from '../components/sections/RetailersSection';
import JoinSection from '../components/sections/JoinSection';
import AICheckerSection from '../components/sections/AICheckerSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SearchSection />
      <FeaturesSection />
      <MapSection />
      <DemoSection />
      <RetailersSection />
      <JoinSection />
      <AICheckerSection />
    </>
  );
}

