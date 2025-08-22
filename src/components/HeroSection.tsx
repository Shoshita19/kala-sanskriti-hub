import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-folk-art.jpg';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Indian Folk Art Collage"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/70 to-transparent"></div>
      </div>

      {/* Pattern Overlay */}
      <div className="absolute inset-0 pattern-heritage opacity-30"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Preserving India's{' '}
            <span className="text-gold animate-pulse">Folk Art</span>
            <br />
            in the Digital Age
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Discover the rich heritage of traditional Indian artforms, meet talented artists, 
            and support the preservation of our cultural legacy.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="btn-heritage group text-lg px-8 py-4">
              Explore Gallery
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="btn-outline-heritage text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary"
            >
              Watch Stories
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-16 h-16 bg-gold/20 rounded-full float-animation"></div>
      <div className="absolute bottom-1/4 right-10 w-12 h-12 bg-secondary/20 rounded-full float-animation" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 right-1/4 w-8 h-8 bg-accent/20 rounded-full float-animation" style={{ animationDelay: '4s' }}></div>
    </section>
  );
};

export default HeroSection;