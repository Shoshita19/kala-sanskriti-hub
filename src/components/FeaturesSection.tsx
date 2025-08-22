import { Palette, Users, BookOpen, Heart } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Palette,
      title: 'Discover Traditional Artforms',
      description: 'Explore the rich diversity of Indian folk art from Warli to Madhubani, each with its unique story and technique.',
      color: 'text-primary'
    },
    {
      icon: Users,
      title: 'Meet Local Artists',
      description: 'Connect with talented artisans who carry forward centuries-old traditions and learn about their artistic journeys.',
      color: 'text-accent'
    },
    {
      icon: BookOpen,
      title: 'Learn Cultural Stories',
      description: 'Discover the fascinating stories, myths, and cultural significance behind each traditional artform.',
      color: 'text-secondary'
    },
    {
      icon: Heart,
      title: 'Support Heritage & Artists',
      description: 'Contribute to the preservation of folk art by supporting artists and cultural initiatives.',
      color: 'text-terracotta'
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
            Explore Our Platform
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Immerse yourself in the world of Indian folk art through our comprehensive platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card-heritage group text-center"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-background to-muted mb-6 ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-8 h-8" />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-4">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;