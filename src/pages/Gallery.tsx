import { useState } from 'react';
import { Search, Filter, ShoppingCart, Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import warliArt from '@/assets/warli-art.jpg';
import madhubaniArt from '@/assets/madhubani-art.jpg';
import gondArt from '@/assets/gond-art.jpg';
import pattachitraArt from '@/assets/pattachitra-art.jpg';
import mysoreArt from '@/assets/mysore-art.jpg';
import kashmiriArt from '@/assets/kashmiri-art.jpg';
import sohraiArt from '@/assets/sohrai-art.jpg';

const Gallery = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState<string[]>([]);

  const artworks = [
    {
      id: '1',
      title: 'Traditional Warli Village Scene',
      artist: 'Jivya Soma Mashe',
      category: 'Warli',
      price: 2500,
      originalPrice: 3500,
      image: warliArt,
      rating: 4.8,
      reviews: 124,
      description: 'Authentic Warli art depicting daily village life',
      state: 'Maharashtra'
    },
    {
      id: '2',
      title: 'Madhubani Fish Motif',
      artist: 'Bharti Dayal',
      category: 'Madhubani',
      price: 1800,
      originalPrice: 2500,
      image: madhubaniArt,
      rating: 4.9,
      reviews: 89,
      description: 'Vibrant Madhubani painting with traditional fish motifs',
      state: 'Bihar'
    },
    {
      id: '3',
      title: 'Gond Tree of Life',
      artist: 'Venkat Raman Singh Shyam',
      category: 'Gond',
      price: 3200,
      originalPrice: 4000,
      image: gondArt,
      rating: 4.7,
      reviews: 156,
      description: 'Intricate Gond art showing the sacred tree of life',
      state: 'Madhya Pradesh'
    },
    {
      id: '4',
      title: 'Pattachitra Jagannath',
      artist: 'Raghurajpur Collective',
      category: 'Pattachitra',
      price: 2200,
      originalPrice: 3000,
      image: pattachitraArt,
      rating: 4.6,
      reviews: 98,
      description: 'Sacred Pattachitra scroll depicting Lord Jagannath',
      state: 'Odisha'
    },
    {
      id: '5',
      title: 'Mysore Palace Art',
      artist: 'Traditional Mysore Artists',
      category: 'Mysore',
      price: 4500,
      originalPrice: 6000,
      image: mysoreArt,
      rating: 4.9,
      reviews: 76,
      description: 'Royal Mysore painting with gold leaf work',
      state: 'Karnataka'
    },
    {
      id: '6',
      title: 'Kashmiri Papier-mâché Box',
      artist: 'Kashmir Handicrafts',
      category: 'Kashmiri',
      price: 1500,
      originalPrice: 2000,
      image: kashmiriArt,
      rating: 4.4,
      reviews: 67,
      description: 'Hand-painted decorative box with floral motifs',
      state: 'Jammu and Kashmir'
    },
    {
      id: '7',
      title: 'Sohrai Harvest Festival',
      artist: 'Tribal Artists Collective',
      category: 'Sohrai',
      price: 1200,
      originalPrice: 1800,
      image: sohraiArt,
      rating: 4.5,
      reviews: 45,
      description: 'Traditional Sohrai art celebrating harvest season',
      state: 'Jharkhand'
    },
    {
      id: '8',
      title: 'Warli Dancing Figures',
      artist: 'Mayur Vayeda',
      category: 'Warli',
      price: 2800,
      originalPrice: 3800,
      image: warliArt,
      rating: 4.8,
      reviews: 112,
      description: 'Dynamic Warli art showing traditional dance forms',
      state: 'Maharashtra'
    }
  ];

  const categories = ['All', 'Warli', 'Madhubani', 'Gond', 'Pattachitra', 'Mysore', 'Kashmiri', 'Sohrai'];

  const filteredArtworks = artworks.filter(artwork => {
    const matchesSearch = artwork.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         artwork.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         artwork.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || artwork.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFavorite = (artworkId: string) => {
    setFavorites(prev => 
      prev.includes(artworkId) 
        ? prev.filter(id => id !== artworkId)
        : [...prev, artworkId]
    );
  };

  const handleBuyNow = (artwork: any) => {
    // In a real app, this would integrate with payment gateway
    alert(`Redirecting to checkout for "${artwork.title}" - ₹${artwork.price}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-earth py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
              Art Gallery
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Discover and purchase authentic Indian folk art directly from talented artists
            </p>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="py-8 bg-background border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  placeholder="Search artworks, artists, or categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <div className="flex gap-2 flex-wrap">
                {categories.map(category => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="transition-all duration-200"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredArtworks.map(artwork => (
                <div key={artwork.id} className="card-heritage group overflow-hidden">
                  <div className="relative">
                    <img
                      src={artwork.image}
                      alt={artwork.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      className={`absolute top-3 right-3 bg-white/90 hover:bg-white ${
                        favorites.includes(artwork.id) ? 'text-red-500' : 'text-gray-600'
                      }`}
                      onClick={() => toggleFavorite(artwork.id)}
                    >
                      <Heart className={`w-4 h-4 ${favorites.includes(artwork.id) ? 'fill-current' : ''}`} />
                    </Button>
                    
                    {artwork.originalPrice > artwork.price && (
                      <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded-md text-sm font-semibold">
                        {Math.round(((artwork.originalPrice - artwork.price) / artwork.originalPrice) * 100)}% OFF
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{artwork.rating}</span>
                      <span className="text-sm text-muted-foreground">({artwork.reviews})</span>
                    </div>

                    <h3 className="text-lg font-semibold text-foreground mb-1 line-clamp-2">
                      {artwork.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground mb-2">by {artwork.artist}</p>
                    <p className="text-sm text-accent mb-3">{artwork.state} • {artwork.category}</p>
                    
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {artwork.description}
                    </p>

                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-2xl font-bold text-primary">₹{artwork.price}</span>
                      {artwork.originalPrice > artwork.price && (
                        <span className="text-sm text-muted-foreground line-through">₹{artwork.originalPrice}</span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        className="btn-heritage flex-1"
                        onClick={() => handleBuyNow(artwork)}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Buy Now
                      </Button>
                      <Button variant="outline" size="icon">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredArtworks.length === 0 && (
              <div className="text-center py-16">
                <p className="text-xl text-muted-foreground mb-4">No artworks found matching your criteria</p>
                <Button onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Gallery;