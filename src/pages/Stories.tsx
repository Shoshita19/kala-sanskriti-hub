import { Calendar, User, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import warliArt from '@/assets/warli-art.jpg';
import madhubaniArt from '@/assets/madhubani-art.jpg';
import gondArt from '@/assets/gond-art.jpg';

const Stories = () => {
  const featuredStories = [
    {
      id: 1,
      title: 'The Sacred Circles of Warli: A 2500-Year Journey',
      excerpt: 'Discover how ancient tribal art from Maharashtra has become a global phenomenon while maintaining its spiritual essence.',
      author: 'Dr. Yashodhara Dalmia',
      date: '2024-08-15',
      readTime: '8 min read',
      category: 'Heritage',
      image: warliArt,
      featured: true
    },
    {
      id: 2,
      title: 'Madhubani Magic: When Women Painted Their Dreams',
      excerpt: 'The incredible story of how Madhubani art transformed from household decoration to international recognition.',
      author: 'Sita Devi Memorial Foundation',
      date: '2024-08-10',
      readTime: '6 min read',
      category: 'Culture',
      image: madhubaniArt,
      featured: true
    },
    {
      id: 3,
      title: 'Gond Art Renaissance: Tribal Stories in Contemporary Times',
      excerpt: 'How Gond artists are adapting ancient traditions to tell modern stories while preserving their cultural identity.',
      author: 'Tribal Art Foundation',
      date: '2024-08-05',
      readTime: '10 min read',
      category: 'Contemporary',
      image: gondArt,
      featured: true
    }
  ];

  const stories = [
    {
      id: 4,
      title: 'The Healing Power of Sohrai Art in Jharkhand Villages',
      excerpt: 'How tribal women use harvest festival art as therapy and community bonding.',
      author: 'Rural Arts Initiative',
      date: '2024-07-28',
      readTime: '5 min read',
      category: 'Community',
      image: null
    },
    {
      id: 5,
      title: 'Digital Age Meets Ancient Traditions: Young Artists Speak',
      excerpt: 'Conversations with millennial folk artists about preserving traditions in the modern world.',
      author: 'Youth Cultural Forum',
      date: '2024-07-22',
      readTime: '7 min read',
      category: 'Innovation',
      image: null
    },
    {
      id: 6,
      title: 'The Economics of Folk Art: Supporting Rural Livelihoods',
      excerpt: 'An analysis of how traditional art forms contribute to rural economies and women empowerment.',
      author: 'Economic Survey Team',
      date: '2024-07-15',
      readTime: '12 min read',
      category: 'Economics',
      image: null
    },
    {
      id: 7,
      title: 'From Temple Walls to Gallery Halls: Pattachitra\'s Journey',
      excerpt: 'The evolution of Odisha\'s sacred scroll paintings from religious art to contemporary exhibitions.',
      author: 'Heritage Documentation',
      date: '2024-07-08',
      readTime: '9 min read',
      category: 'Heritage',
      image: null
    },
    {
      id: 8,
      title: 'Colors of Culture: The Natural Pigments Revolution',
      excerpt: 'How traditional artists are leading the sustainable art movement with natural, eco-friendly materials.',
      author: 'Eco-Art Collective',
      date: '2024-07-01',
      readTime: '6 min read',
      category: 'Sustainability',
      image: null
    },
    {
      id: 9,
      title: 'Virtual Museums: Bringing Folk Art to Global Audiences',
      excerpt: 'The digital transformation of folk art preservation and its impact on cultural accessibility.',
      author: 'Digital Heritage Lab',
      date: '2024-06-25',
      readTime: '8 min read',
      category: 'Technology',
      image: null
    }
  ];

  const categories = ['All', 'Heritage', 'Culture', 'Contemporary', 'Community', 'Innovation', 'Economics', 'Technology', 'Sustainability'];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-earth py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
              Cultural Stories
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Explore the rich narratives behind India's folk art traditions and the people who keep them alive
            </p>
          </div>
        </section>

        {/* Featured Stories */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold text-primary mb-12 text-center">Featured Stories</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              {featuredStories.map(story => (
                <article key={story.id} className="card-heritage group overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                        {story.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-serif font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                      {story.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-4 line-clamp-3">
                      {story.excerpt}
                    </p>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {story.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(story.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {story.readTime}
                      </div>
                    </div>
                    
                    <Button className="w-full group">
                      Read Story
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map(category => (
                <Button
                  key={category}
                  variant="outline"
                  size="sm"
                  className="transition-all duration-200"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* All Stories */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold text-primary mb-12 text-center">More Stories</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {stories.map(story => (
                <article key={story.id} className="card-heritage group">
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="bg-accent/20 text-accent px-2 py-1 rounded text-sm font-medium">
                        {story.category}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-serif font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                      {story.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-4 line-clamp-3">
                      {story.excerpt}
                    </p>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {story.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {story.readTime}
                      </div>
                    </div>
                    
                    <Button variant="outline" className="w-full group">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="bg-gradient-earth py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-2xl mx-auto">
              <BookOpen className="w-16 h-16 text-white mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
                Stay Connected to Culture
              </h2>
              <p className="text-xl text-gray-200 mb-8">
                Subscribe to our newsletter for weekly stories, artist features, and cultural insights
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white"
                />
                <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Stories;