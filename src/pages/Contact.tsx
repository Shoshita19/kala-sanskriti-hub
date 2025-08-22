import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Users, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['KalaSanskriti Cultural Center', 'Sector 15, Noida, Uttar Pradesh', 'India - 201301'],
      link: 'Get Directions'
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+91 98765 43210', '+91 11 4567 8900', 'Mon-Sat: 9:00 AM - 6:00 PM'],
      link: 'Call Now'
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@kalasanskriti.org', 'support@kalasanskriti.org', 'partnerships@kalasanskriti.org'],
      link: 'Send Email'
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 4:00 PM', 'Sunday: Closed'],
      link: 'Schedule Visit'
    }
  ];

  const departments = [
    {
      title: 'General Inquiries',
      email: 'info@kalasanskriti.org',
      description: 'Questions about our platform, artists, or artworks'
    },
    {
      title: 'Artist Support',
      email: 'artists@kalasanskriti.org',
      description: 'For artists wanting to join our platform'
    },
    {
      title: 'Partnerships',
      email: 'partnerships@kalasanskriti.org',
      description: 'Corporate partnerships and collaborations'
    },
    {
      title: 'Media & Press',
      email: 'media@kalasanskriti.org',
      description: 'Press inquiries and media relations'
    },
    {
      title: 'Education',
      email: 'education@kalasanskriti.org',
      description: 'Workshops, courses, and educational programs'
    },
    {
      title: 'Technical Support',
      email: 'support@kalasanskriti.org',
      description: 'Website issues and technical assistance'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-earth py-16">
          <div className="container mx-auto px-4 text-center">
            <MessageSquare className="w-16 h-16 text-white mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              We'd love to hear from you. Reach out with questions, suggestions, or to learn more about supporting folk artists
            </p>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {contactInfo.map((info, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4">
                      <info.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">{info.title}</h3>
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-sm text-muted-foreground mb-1">
                        {detail}
                      </p>
                    ))}
                    <Button variant="outline" size="sm" className="mt-3">
                      {info.link}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form and Departments */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-serif font-bold text-primary mb-6">Send us a Message</h2>
                
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
                      <Input placeholder="Enter your first name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
                      <Input placeholder="Enter your last name" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                    <Input type="email" placeholder="Enter your email address" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                    <Input type="tel" placeholder="Enter your phone number" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                    <Input placeholder="What is this regarding?" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                    <Textarea 
                      placeholder="Tell us more about your inquiry..."
                      rows={5}
                    />
                  </div>
                  
                  <Button className="w-full btn-heritage">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </div>

              {/* Departments */}
              <div>
                <h2 className="text-3xl font-serif font-bold text-primary mb-6">Contact Departments</h2>
                
                <div className="space-y-4">
                  {departments.map((dept, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <h3 className="text-lg font-semibold text-foreground mb-1">{dept.title}</h3>
                        <p className="text-accent font-medium mb-2">{dept.email}</p>
                        <p className="text-sm text-muted-foreground">{dept.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold text-primary mb-12 text-center">Frequently Asked Questions</h2>
            
            <div className="max-w-4xl mx-auto space-y-6">
              {[
                {
                  question: "How can I become a featured artist on KalaSanskriti?",
                  answer: "Artists can apply through our artist portal. We review applications based on authenticity, skill level, and commitment to traditional folk art. Contact artists@kalasanskriti.org for more information."
                },
                {
                  question: "What percentage of artwork sales goes to artists?",
                  answer: "Artists receive 70% of the artwork sale price. 20% goes toward platform maintenance and marketing, and 10% supports cultural preservation initiatives."
                },
                {
                  question: "Do you ship artworks internationally?",
                  answer: "Yes, we ship to most countries worldwide. International shipping costs vary by destination and artwork size. Delivery typically takes 7-14 business days."
                },
                {
                  question: "How can I verify the authenticity of artworks?",
                  answer: "All our artworks come with certificates of authenticity from the artists. We also provide detailed information about the artist's background and the traditional techniques used."
                },
                {
                  question: "Can I visit artists' workshops?",
                  answer: "We organize workshop visits and cultural tours. Contact our education department at education@kalasanskriti.org to learn about upcoming opportunities."
                },
                {
                  question: "How can my company partner with KalaSanskriti?",
                  answer: "We offer various partnership opportunities including sponsorships, CSR programs, and cultural initiatives. Contact partnerships@kalasanskriti.org to discuss collaboration possibilities."
                }
              ].map((faq, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg text-foreground">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Emergency Contact */}
        <section className="bg-gradient-earth py-16">
          <div className="container mx-auto px-4 text-center">
            <Heart className="w-16 h-16 text-white mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
              Need Immediate Assistance?
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              For urgent matters or time-sensitive inquiries, reach out to us directly
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 font-semibold">
                <Phone className="w-5 h-5 mr-2" />
                Call +91 98765 43210
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                <Mail className="w-5 h-5 mr-2" />
                Email Support
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Contact;