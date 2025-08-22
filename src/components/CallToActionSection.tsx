import { ArrowRight, Heart, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CallToActionSection = () => {
  return (
    <section className="py-20 bg-gradient-earth relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-primary/10 rounded-full float-animation"></div>
      <div className="absolute bottom-10 right-10 w-24 h-24 bg-secondary/10 rounded-full float-animation" style={{ animationDelay: '3s' }}></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-accent/10 rounded-full float-animation" style={{ animationDelay: '1.5s' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-primary mb-6 leading-tight">
            Support Our Artists
          </h2>
          
          <p className="text-2xl md:text-3xl text-accent font-semibold mb-4">
            Keep Folk Culture Alive
          </p>
          
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Join our mission to preserve India's rich folk art heritage. Every contribution 
            helps artists continue their craft and ensures these precious traditions survive 
            for future generations.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button size="lg" className="btn-heritage group text-lg px-8 py-4">
              <Heart className="mr-3 w-5 h-5" />
              Explore Gallery
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button size="lg" className="btn-cultural group text-lg px-8 py-4">
              <BookOpen className="mr-3 w-5 h-5" />
              Read Stories
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Impact Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Artists Supported</div>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">50+</div>
              <div className="text-muted-foreground">Art Forms Preserved</div>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary mb-2">10K+</div>
              <div className="text-muted-foreground">Cultural Stories Shared</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;