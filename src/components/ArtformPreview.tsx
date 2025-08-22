import { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import warliArt from '@/assets/warli-art.jpg';
import madhubaniArt from '@/assets/madhubani-art.jpg';
import gondArt from '@/assets/gond-art.jpg';

const ArtformPreview = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const artforms = [
    {
      name: 'Warli Art',
      origin: 'Maharashtra',
      image: warliArt,
      description: 'Ancient tribal art form featuring simple geometric patterns and figures depicting daily life.',
      established: '3000+ years ago'
    },
    {
      name: 'Madhubani Art',
      origin: 'Bihar',
      image: madhubaniArt,
      description: 'Vibrant folk art known for intricate patterns, bright colors, and mythological themes.',
      established: '7th century'
    },
    {
      name: 'Gond Art',
      origin: 'Madhya Pradesh',
      image: gondArt,
      description: 'Traditional tribal art using dots and lines to create stunning patterns inspired by nature.',
      established: '1400+ years ago'
    },
    {
      name: 'Tanjore Painting',
      origin: 'Tamil Nadu',
      image: madhubaniArt, // Using placeholder
      description: 'Classical art form known for gold foil work and depicting Hindu deities.',
      established: '16th century'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % artforms.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + artforms.length) % artforms.length);
  };

  return (
    <section className="py-20 bg-gradient-earth">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
            Traditional Artforms
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Journey through India's diverse artistic heritage
          </p>
        </div>

        {/* Slider */}
        <div className="relative max-w-6xl mx-auto mb-12">
          <div className="overflow-hidden rounded-2xl shadow-[var(--shadow-cultural)]">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {artforms.map((artform, index) => (
                <div key={index} className="min-w-full">
                  <div className="grid md:grid-cols-2 gap-8 items-center bg-card p-8">
                    <div className="order-2 md:order-1">
                      <div className="mb-4">
                        <span className="text-sm text-accent font-semibold bg-accent/10 px-3 py-1 rounded-full">
                          {artform.origin}
                        </span>
                        <span className="ml-2 text-sm text-muted-foreground">
                          {artform.established}
                        </span>
                      </div>
                      
                      <h3 className="text-3xl font-serif font-bold text-primary mb-4">
                        {artform.name}
                      </h3>
                      
                      <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                        {artform.description}
                      </p>
                      
                      <Button className="btn-heritage">
                        Learn More
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="order-1 md:order-2">
                      <img
                        src={artform.image}
                        alt={artform.name}
                        className="w-full h-80 object-cover rounded-xl shadow-[var(--shadow-warm)]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            onClick={prevSlide}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            onClick={nextSlide}
          >
            <ChevronRight className="w-5 h-5" />
          </Button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {artforms.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === currentSlide ? 'bg-primary' : 'bg-border'
                }`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Button size="lg" className="btn-cultural">
            View Full Gallery
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ArtformPreview;