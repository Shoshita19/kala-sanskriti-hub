import { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const [currentQuote, setCurrentQuote] = useState(0);

  const quotes = [
    {
      text: "Art is the only way to run away without leaving home.",
      author: "Twyla Tharp",
      context: "American Dancer & Choreographer"
    },
    {
      text: "Every artist dips his brush in his own soul, and paints his own nature into his pictures.",
      author: "Henry Ward Beecher",
      context: "American Clergyman"
    },
    {
      text: "The purpose of art is washing the dust of daily life off our souls.",
      author: "Pablo Picasso",
      context: "Spanish Artist"
    },
    {
      text: "Culture is the widening of the mind and of the spirit.",
      author: "Jawaharlal Nehru",
      context: "First Prime Minister of India"
    },
    {
      text: "Art enables us to find ourselves and lose ourselves at the same time.",
      author: "Thomas Merton",
      context: "American Writer"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [quotes.length]);

  return (
    <section className="py-20 bg-gradient-heritage">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Section Header */}
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground mb-16">
            Voices of Culture
          </h2>

          {/* Quote Carousel */}
          <div className="relative min-h-[300px] flex items-center justify-center">
            <div className="absolute inset-0 flex items-center justify-center">
              {quotes.map((quote, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ${
                    index === currentQuote 
                      ? 'opacity-100 transform translate-y-0' 
                      : 'opacity-0 transform translate-y-8'
                  }`}
                >
                  <Quote className="w-16 h-16 text-gold mb-8 opacity-50" />
                  
                  <blockquote className="text-2xl md:text-3xl font-serif text-primary-foreground leading-relaxed mb-8 max-w-3xl">
                    "{quote.text}"
                  </blockquote>
                  
                  <div className="text-center">
                    <p className="text-xl font-semibold text-gold mb-1">
                      — {quote.author}
                    </p>
                    <p className="text-primary-foreground/80">
                      {quote.context}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quote Indicators */}
          <div className="flex justify-center space-x-3 mt-12">
            {quotes.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentQuote 
                    ? 'bg-gold scale-125' 
                    : 'bg-primary-foreground/30 hover:bg-primary-foreground/50'
                }`}
                onClick={() => setCurrentQuote(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;