import { Mail, MapPin, Award, Star, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import artist1 from '@/assets/artist-1.jpg';
import artist2 from '@/assets/artist-2.jpg';

const Artists = () => {
  const artists = [
    {
      id: 1,
      name: 'Jivya Soma Mashe',
      artform: 'Warli Art',
      location: 'Thane, Maharashtra',
      image: artist1,
      bio: 'Padma Shri awardee and master of Warli art, Jivya Soma Mashe transformed this ancient tribal art form into a globally recognized cultural treasure. His work depicts the harmony between humans and nature.',
      achievements: [
        'Padma Shri Award (2011)',
        'Prince Claus Award (2009)',
        'Over 50 international exhibitions',
        'UNESCO recognition'
      ],
      specialty: 'Traditional village scenes, ritual ceremonies',
      experience: '50+ years',
      rating: 4.9,
      artworksSold: 1200,
      priceRange: '₹2,000 - ₹50,000'
    },
    {
      id: 2,
      name: 'Bharti Dayal',
      artform: 'Madhubani Painting',
      location: 'Darbhanga, Bihar',
      image: artist2,
      bio: 'A master artist from the heart of Madhubani tradition, Bharti Dayal has dedicated her life to preserving and promoting the vibrant folk art of Bihar. Her intricate patterns tell stories of mythology and daily life.',
      achievements: [
        'National Award for Folk Art (2018)',
        'Bihar Ratna (2020)',
        'Featured in National Geographic',
        'Trained over 500 women artists'
      ],
      specialty: 'Fish motifs, goddess paintings, wedding themes',
      experience: '35+ years',
      rating: 4.8,
      artworksSold: 800,
      priceRange: '₹1,500 - ₹30,000'
    },
    {
      id: 3,
      name: 'Venkat Raman Singh Shyam',
      artform: 'Gond Art',
      location: 'Bhopal, Madhya Pradesh',
      image: artist1,
      bio: 'Contemporary Gond artist who bridges traditional tribal art with modern narratives. His work explores the relationship between nature, mythology, and urban life through intricate dot patterns.',
      achievements: [
        'Shikhar Samman (2019)',
        'International recognition',
        'Museum collections worldwide',
        'Cultural ambassador for Gond art'
      ],
      specialty: 'Contemporary interpretations, nature themes',
      experience: '25+ years',
      rating: 4.7,
      artworksSold: 650,
      priceRange: '₹3,000 - ₹75,000'
    },
    {
      id: 4,
      name: 'Raghurajpur Collective',
      artform: 'Pattachitra',
      location: 'Puri, Odisha',
      image: artist2,
      bio: 'A collective of traditional Pattachitra artists from the heritage village of Raghurajpur. They continue the ancient tradition of scroll painting that adorns the Jagannath temple.',
      achievements: [
        'UNESCO Heritage Village status',
        'Government of India recognition',
        'International cultural exchanges',
        'Preserving 700-year-old tradition'
      ],
      specialty: 'Jagannath themes, mythological scrolls',
      experience: '100+ years collective',
      rating: 4.9,
      artworksSold: 2000,
      priceRange: '₹1,800 - ₹40,000'
    },
    {
      id: 5,
      name: 'Mysore Palace Artists',
      artform: 'Mysore Painting',
      location: 'Mysore, Karnataka',
      image: artist1,
      bio: 'Traditional court artists who maintain the royal legacy of Mysore painting. Their work continues the classical tradition of detailed brushwork and gold leaf application.',
      achievements: [
        'Royal patronage since 14th century',
        'Karnataka State Award',
        'International exhibitions',
        'Cultural heritage preservation'
      ],
      specialty: 'Royal portraits, deity paintings, gold leaf work',
      experience: '600+ years tradition',
      rating: 4.8,
      artworksSold: 450,
      priceRange: '₹4,000 - ₹1,00,000'
    },
    {
      id: 6,
      name: 'Kashmir Handicrafts Guild',
      artform: 'Papier-mâché Art',
      location: 'Srinagar, Jammu & Kashmir',
      image: artist2,
      bio: 'Master craftsmen specializing in the delicate art of Papier-mâché. Their work reflects the rich cultural heritage of Kashmir with Persian and Central Asian influences.',
      achievements: [
        'Geographical Indication tag',
        'Export excellence award',
        'Cultural preservation efforts',
        'Skill development programs'
      ],
      specialty: 'Decorative boxes, vases, ornamental items',
      experience: '400+ years tradition',
      rating: 4.6,
      artworksSold: 750,
      priceRange: '₹1,200 - ₹25,000'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-earth py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
              Meet Our Artists
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Discover the talented artisans who keep India's folk art traditions alive
            </p>
          </div>
        </section>

        {/* Artists Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {artists.map(artist => (
                <div key={artist.id} className="card-heritage group">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="md:w-1/3">
                      <img
                        src={artist.image}
                        alt={artist.name}
                        className="w-full h-64 md:h-full object-cover rounded-lg"
                      />
                    </div>
                    
                    <div className="md:w-2/3 space-y-4">
                      <div>
                        <h3 className="text-2xl font-serif font-bold text-primary mb-2">
                          {artist.name}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                          <span className="text-accent font-semibold">{artist.artform}</span>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {artist.location}
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm mb-4">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{artist.rating}</span>
                          </div>
                          <span className="text-muted-foreground">{artist.artworksSold} artworks sold</span>
                        </div>
                      </div>

                      <p className="text-muted-foreground leading-relaxed">
                        {artist.bio}
                      </p>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-semibold text-foreground">Specialty:</span>
                          <p className="text-muted-foreground">{artist.specialty}</p>
                        </div>
                        <div>
                          <span className="font-semibold text-foreground">Experience:</span>
                          <p className="text-muted-foreground">{artist.experience}</p>
                        </div>
                      </div>

                      <div>
                        <span className="font-semibold text-foreground text-sm">Price Range:</span>
                        <p className="text-primary font-bold">{artist.priceRange}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-foreground mb-2 text-sm flex items-center gap-2">
                          <Award className="w-4 h-4" />
                          Achievements
                        </h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          {artist.achievements.map((achievement, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-accent font-bold">•</span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex gap-3 pt-2">
                        <Button className="btn-heritage flex-1">
                          View Artworks
                        </Button>
                        <Button variant="outline" size="icon">
                          <Mail className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="icon">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gradient-earth py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
              Become a Featured Artist
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Join our platform and showcase your traditional art to a global audience
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
                Apply to Join
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                Learn More
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Artists;