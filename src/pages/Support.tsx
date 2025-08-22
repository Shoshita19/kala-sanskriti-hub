import { Heart, Users, Palette, BookOpen, Target, DollarSign, Gift, Handshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Support = () => {
  const impactStats = [
    { number: '1,250+', label: 'Artists Supported', icon: Users },
    { number: '45', label: 'Art Forms Preserved', icon: Palette },
    { number: '15,000+', label: 'Artworks Created', icon: Gift },
    { number: '₹50L+', label: 'Direct Income Generated', icon: DollarSign }
  ];

  const supportOptions = [
    {
      title: 'Monthly Artist Sponsorship',
      description: 'Sponsor an artist directly and support their livelihood',
      amount: '₹2,000/month',
      benefits: ['Direct impact on artist income', 'Monthly progress updates', 'Exclusive artwork previews', 'Certificate of appreciation'],
      popular: true
    },
    {
      title: 'Art Form Preservation Fund',
      description: 'Contribute to preserving endangered folk art traditions',
      amount: '₹5,000/year',
      benefits: ['Support documentation projects', 'Fund training programs', 'Preserve cultural knowledge', 'Annual impact report']
    },
    {
      title: 'Education & Workshop Support',
      description: 'Help us conduct workshops and cultural education programs',
      amount: '₹1,500/month',
      benefits: ['Support rural workshops', 'Fund educational materials', 'Sponsor student participation', 'Community impact stories']
    },
    {
      title: 'One-time Donation',
      description: 'Make a flexible contribution to support our mission',
      amount: 'Any amount',
      benefits: ['Immediate impact', 'Flexible giving', 'Multiple payment options', 'Donation certificate']
    }
  ];

  const donationTiers = [
    { amount: 500, title: 'Art Supporter', description: 'Fund basic art materials for one artist' },
    { amount: 1500, title: 'Culture Patron', description: 'Support a workshop for 10 students' },
    { amount: 3000, title: 'Heritage Champion', description: 'Sponsor documentation of one art form' },
    { amount: 5000, title: 'Cultural Ambassador', description: 'Fund a month-long artist residency' },
    { amount: 10000, title: 'Legacy Builder', description: 'Establish an annual scholarship fund' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-earth py-16">
          <div className="container mx-auto px-4 text-center">
            <Heart className="w-16 h-16 text-white mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
              Support Folk Artists
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">
              Join us in preserving India's rich cultural heritage and supporting the talented artisans who keep these traditions alive
            </p>
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100 font-semibold">
              Start Supporting Today
            </Button>
          </div>
        </section>

        {/* Impact Statistics */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold text-primary mb-12 text-center">Our Impact So Far</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {impactStats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary text-primary-foreground rounded-full mb-4">
                    <stat.icon className="w-8 h-8" />
                  </div>
                  <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Support Options */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold text-primary mb-12 text-center">Ways to Support</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {supportOptions.map((option, index) => (
                <Card key={index} className={`relative ${option.popular ? 'ring-2 ring-primary' : ''}`}>
                  {option.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <CardHeader>
                    <CardTitle className="text-xl font-serif text-primary">{option.title}</CardTitle>
                    <p className="text-muted-foreground">{option.description}</p>
                    <div className="text-2xl font-bold text-accent">{option.amount}</div>
                  </CardHeader>
                  
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {option.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-start gap-2 text-sm">
                          <span className="text-green-500 font-bold">✓</span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    
                    <Button className="w-full btn-heritage">
                      Choose This Option
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Donation Tiers */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold text-primary mb-12 text-center">Donation Tiers</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {donationTiers.map((tier, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-primary mb-2">₹{tier.amount}</div>
                    <div className="font-semibold text-foreground mb-2">{tier.title}</div>
                    <p className="text-sm text-muted-foreground mb-4">{tier.description}</p>
                    <Button size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                      Donate
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How Your Money Helps */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold text-primary mb-12 text-center">How Your Money Helps</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground mb-3">Direct Artist Support</h3>
                <p className="text-muted-foreground">
                  70% of donations go directly to artists as income, art materials, and skill development programs
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground mb-3">Cultural Preservation</h3>
                <p className="text-muted-foreground">
                  20% funds documentation, research, and preservation of traditional art forms and techniques
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground mb-3">Platform Development</h3>
                <p className="text-muted-foreground">
                  10% goes toward maintaining and improving our platform to better serve artists and supporters
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Corporate Partnership */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <Handshake className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="text-3xl font-serif font-bold text-primary mb-6">Corporate Partnership</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Partner with us to make a larger impact while showcasing your commitment to cultural preservation and social responsibility
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card>
                  <CardContent className="p-6 text-center">
                    <h3 className="font-bold text-foreground mb-2">Bronze Partner</h3>
                    <div className="text-2xl font-bold text-primary mb-2">₹1L+</div>
                    <p className="text-sm text-muted-foreground">Logo placement, quarterly reports</p>
                  </CardContent>
                </Card>
                
                <Card className="ring-2 ring-primary">
                  <CardContent className="p-6 text-center">
                    <h3 className="font-bold text-foreground mb-2">Silver Partner</h3>
                    <div className="text-2xl font-bold text-primary mb-2">₹5L+</div>
                    <p className="text-sm text-muted-foreground">Dedicated workshops, branding opportunities</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6 text-center">
                    <h3 className="font-bold text-foreground mb-2">Gold Partner</h3>
                    <div className="text-2xl font-bold text-primary mb-2">₹10L+</div>
                    <p className="text-sm text-muted-foreground">Custom programs, major events sponsorship</p>
                  </CardContent>
                </Card>
              </div>
              
              <Button size="lg" className="btn-heritage">
                Explore Corporate Partnership
              </Button>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gradient-earth py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
              Every Contribution Matters
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Whether it's ₹100 or ₹10,000, your support directly impacts the lives of traditional artists and helps preserve India's cultural heritage for future generations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 font-semibold">
                Donate Now
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                Sponsor an Artist
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Support;