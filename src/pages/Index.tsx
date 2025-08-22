import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import FeaturesSection from '@/components/FeaturesSection';
import ArtformPreview from '@/components/ArtformPreview';
import ArtistSpotlight from '@/components/ArtistSpotlight';
import TestimonialsSection from '@/components/TestimonialsSection';
import InteractiveMap from '@/components/InteractiveMap';
import CallToActionSection from '@/components/CallToActionSection';
import Footer from '@/components/Footer';
import QuizPopup from '@/components/QuizPopup';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <ArtformPreview />
        <InteractiveMap />
        <ArtistSpotlight />
        <TestimonialsSection />
        <CallToActionSection />
      </main>
      <Footer />
      <QuizPopup />
    </div>
  );
};

export default Index;
