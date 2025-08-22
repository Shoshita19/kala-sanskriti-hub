const AboutSection = () => {
  return (
    <section className="py-20 bg-gradient-earth">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8">
            About KalaSanskriti
          </h2>
          
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="text-xl leading-relaxed mb-6">
              KalaSanskriti is a digital platform dedicated to preserving and promoting India's rich 
              traditional folk art heritage. We bridge the gap between ancient artistic traditions 
              and the modern world, creating opportunities for artists to showcase their work while 
              educating global audiences about our cultural treasures.
            </p>
            
            <p className="text-lg leading-relaxed mb-6">
              From the geometric patterns of Warli art to the intricate details of Madhubani paintings, 
              we celebrate the diversity and beauty of Indian folk artforms. Our mission is to ensure 
              these time-honored traditions continue to thrive in the digital age.
            </p>
            
            <p className="text-lg leading-relaxed">
              Join us in this journey of cultural preservation and artistic discovery. Together, 
              we can keep India's folk art legacy alive for future generations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;