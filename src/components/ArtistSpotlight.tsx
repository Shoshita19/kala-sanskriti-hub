import { ArrowRight, MapPin, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import artist1 from '@/assets/artist-1.jpg';
import artist2 from '@/assets/artist-2.jpg';

const ArtistSpotlight = () => {
  const artists = [
    {
      name: 'Sunita Devi',
      artform: 'Madhubani Painting',
      location: 'Mithila, Bihar',
      image: artist1,
      bio: 'Master artist with over 30 years of experience in traditional Madhubani painting. Sunita has trained hundreds of students and has exhibited her work internationally.',
      achievements: ['Padma Shri Recipient', 'UNESCO Artist', '50+ Exhibitions'],
      yearsActive: '30+ years'
    },
    {
      name: 'Ramesh Hengadi',
      artform: 'Warli Art',
      location: 'Thane, Maharashtra',
      image: artist2,
      bio: 'Renowned Warli artist from the Warli tribe, dedicated to preserving authentic tribal art traditions. His work bridges ancient techniques with contemporary themes.',
      achievements: ['Tribal Art Master', 'Cultural Ambassador', 'Art Preservation Award'],
      yearsActive: '25+ years'
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
            Artist Spotlight
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Meet the talented artisans preserving India's folk art traditions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {artists.map((artist, index) => (
            <div key={index} className="card-heritage">
              {/* Artist Image */}
              <div className="relative mb-6">
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="w-full h-80 object-cover rounded-xl"
                />
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  {artist.yearsActive}
                </div>
              </div>

              {/* Artist Info */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-primary mb-2">
                    {artist.name}
                  </h3>
                  <p className="text-lg text-accent font-semibold mb-1">
                    {artist.artform}
                  </p>
                  <div className="flex items-center text-muted-foreground">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>{artist.location}</span>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  {artist.bio}
                </p>

                {/* Achievements */}
                <div className="space-y-2">
                  <div className="flex items-center text-sm font-semibold text-foreground mb-2">
                    <Award className="w-4 h-4 mr-2 text-gold" />
                    Achievements
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {artist.achievements.map((achievement, i) => (
                      <span
                        key={i}
                        className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm"
                      >
                        {achievement}
                      </span>
                    ))}
                  </div>
                </div>

                <Button className="btn-outline-heritage w-full">
                  View Artist Profile
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Button size="lg" className="btn-heritage">
            View More Artists
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ArtistSpotlight;