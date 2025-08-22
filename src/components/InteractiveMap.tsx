import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const InteractiveMap = () => {
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stateArtforms = {
    'Maharashtra': {
      artform: 'Warli Art',
      description: 'Ancient tribal art featuring simple geometric patterns depicting daily life.',
      techniques: ['White rice paste on mud walls', 'Geometric patterns', 'Tribal motifs'],
      significance: 'Represents harmony between humans and nature'
    },
    'Bihar': {
      artform: 'Madhubani Art',
      description: 'Vibrant folk art known for intricate patterns and mythological themes.',
      techniques: ['Natural dyes', 'Finger painting', 'Fine brush work'],
      significance: 'Celebrates festivals and life events'
    },
    'Madhya Pradesh': {
      artform: 'Gond Art',
      description: 'Traditional tribal art using dots and lines inspired by nature.',
      techniques: ['Dot patterns', 'Natural colors', 'Story-telling'],
      significance: 'Connects with nature and tribal folklore'
    },
    'Tamil Nadu': {
      artform: 'Tanjore Painting',
      description: 'Classical art form with gold foil work depicting Hindu deities.',
      techniques: ['Gold leaf application', 'Natural pigments', 'Religious themes'],
      significance: 'Devotional art with spiritual significance'
    },
    'Karnataka': {
      artform: 'Mysore Painting',
      description: 'Classical painting style known for intricate details and vibrant colors.',
      techniques: ['Natural pigments', 'Gold leaf work', 'Fine brushwork'],
      significance: 'Royal art form depicting deities and court scenes'
    },
    'Odisha': {
      artform: 'Pattachitra',
      description: 'Traditional scroll painting depicting mythological narratives.',
      techniques: ['Cloth canvas', 'Natural colors', 'Fine line work'],
      significance: 'Sacred art form used in Jagannath temples'
    },
    'Jammu and Kashmir': {
      artform: 'Kashmiri Papier-mâché',
      description: 'Delicate art form creating painted objects from paper pulp.',
      techniques: ['Paper pulp molding', 'Hand painting', 'Gold detailing'],
      significance: 'Reflects Persian and Central Asian influences'
    },
    'Jharkhand': {
      artform: 'Sohrai Art',
      description: 'Tribal wall art celebrating harvest festivals.',
      techniques: ['Mud and natural pigments', 'Finger painting', 'Animal motifs'],
      significance: 'Celebrates bond between humans, animals, and nature'
    },
    'Rajasthan': {
      artform: 'Phad Painting',
      description: 'Epic scroll paintings narrating folk tales and heroic stories.',
      techniques: ['Hand-spun cloth', 'Natural colors', 'Folk narrative style'],
      significance: 'Mobile temples for folk deities and storytelling'
    },
    'West Bengal': {
      artform: 'Kalighat Painting',
      description: 'Folk art depicting mythological and contemporary themes.',
      techniques: ['Bold brush strokes', 'Water colors', 'Simple compositions'],
      significance: 'Bridges traditional and modern artistic expressions'
    },
    'Gujarat': {
      artform: 'Rogan Art',
      description: 'Textile art using castor oil paint on fabric.',
      techniques: ['Castor oil paint', 'Metal stylus', 'Fabric painting'],
      significance: 'Ancient craft symbolizing prosperity'
    },
    'Kerala': {
      artform: 'Mural Painting',
      description: 'Temple art featuring divine figures with distinctive colors.',
      techniques: ['Natural pigments', 'Lime plaster', 'Divine iconography'],
      significance: 'Sacred art representing divine stories'
    }
  };

  const handleStateClick = (stateName: string) => {
    setSelectedState(stateName);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedState(null);
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
            Explore India's Art Map
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Click on any state to discover its unique folk art traditions
          </p>
        </div>

        {/* Simplified Interactive Map */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-earth rounded-2xl p-8 shadow-[var(--shadow-cultural)]">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.keys(stateArtforms).map((state) => (
                <button
                  key={state}
                  onClick={() => handleStateClick(state)}
                  className="card-heritage text-center p-6 hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-105"
                >
                  <div className="text-lg font-semibold mb-2">{state}</div>
                  <div className="text-sm opacity-75">
                    {stateArtforms[state as keyof typeof stateArtforms].artform}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Modal for State Details */}
        {isModalOpen && selectedState && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-background rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-3xl font-serif font-bold text-primary mb-2">
                    {selectedState}
                  </h3>
                  <p className="text-xl text-accent font-semibold">
                    {stateArtforms[selectedState as keyof typeof stateArtforms].artform}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={closeModal}
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Description</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {stateArtforms[selectedState as keyof typeof stateArtforms].description}
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Techniques</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    {stateArtforms[selectedState as keyof typeof stateArtforms].techniques.map((technique, index) => (
                      <li key={index}>{technique}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Cultural Significance</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {stateArtforms[selectedState as keyof typeof stateArtforms].significance}
                  </p>
                </div>

                <div className="pt-4">
                  <Button className="btn-heritage w-full">
                    Explore {stateArtforms[selectedState as keyof typeof stateArtforms].artform} Gallery
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default InteractiveMap;