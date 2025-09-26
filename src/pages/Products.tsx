import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Shield, Thermometer, Volume2, Wrench } from 'lucide-react';
import plasticWindowsImg from '@/assets/plastic-windows.jpg';
import plasticDoorsImg from '@/assets/plastic-doors.jpg';
import woodenDoorsImg from '@/assets/wooden-doors.jpg';
import aluminumShuttersImg from '@/assets/aluminum-shutters.jpg';

const Products = () => {
  const products = [
    {
      id: 'plastic-windows',
      title: 'Plastic Windows',
      image: plasticWindowsImg,
      description: 'High-quality PVC windows with excellent insulation and durability.',
      benefits: [
        'Energy efficient double glazing',
        'Weather resistant PVC frames',
        'Low maintenance required',
        'Sound insulation properties'
      ],
      features: ['Multi-point locking', 'Tilt & turn functionality', 'Custom sizes available']
    },
    {
      id: 'plastic-doors',
      title: 'Plastic Doors',
      image: plasticDoorsImg,
      description: 'Durable and stylish PVC entrance doors for residential and commercial use.',
      benefits: [
        'Superior security features',
        'Thermal insulation',
        'Fade resistant colors',
        'Easy to clean and maintain'
      ],
      features: ['Reinforced steel core', 'Multi-color options', 'Glazed panels available']
    },
    {
      id: 'wooden-doors',
      title: 'Wooden Doors',
      image: woodenDoorsImg,
      description: 'Premium wooden doors crafted from finest materials for elegant entrances.',
      benefits: [
        'Natural beauty and warmth',
        'Customizable designs',
        'Long-lasting durability',
        'Enhances property value'
      ],
      features: ['Solid wood construction', 'Various wood species', 'Custom finishing options']
    },
    {
      id: 'aluminum-shutters',
      title: 'Aluminum Shutters',
      image: aluminumShuttersImg,
      description: 'Modern roller blinds and shutters for privacy, security, and style.',
      benefits: [
        'Enhanced privacy control',
        'Security protection',
        'Weather resistance',
        'Motorized options available'
      ],
      features: ['Remote control system', 'Timer functionality', 'Wind resistant design']
    }
  ];

  const iconMap = {
    'Energy efficient double glazing': Shield,
    'Superior security features': Shield,
    'Natural beauty and warmth': Thermometer,
    'Enhanced privacy control': Volume2,
    'Weather resistant PVC frames': Shield,
    'Thermal insulation': Thermometer,
    'Customizable designs': Wrench,
    'Security protection': Shield
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary to-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Our Products
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover our comprehensive range of high-quality windows, doors, and shutters 
            designed to enhance your home's comfort, security, and style.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {products.map((product, index) => (
              <div 
                key={product.id} 
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="relative">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-96 object-cover rounded-lg shadow-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
                  </div>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <Badge variant="secondary" className="mb-4">
                    {product.title}
                  </Badge>
                  <h2 className="text-3xl font-bold text-foreground mb-4">
                    {product.title}
                  </h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    {product.description}
                  </p>
                  
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Key Benefits:</h3>
                    <ul className="space-y-2">
                      {product.benefits.map((benefit, idx) => {
                        const IconComponent = iconMap[benefit as keyof typeof iconMap] || Shield;
                        return (
                          <li key={idx} className="flex items-center space-x-2">
                            <IconComponent className="w-5 h-5 text-primary" />
                            <span className="text-muted-foreground">{benefit}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Features:</h3>
                    <div className="flex flex-wrap gap-2">
                      {product.features.map((feature, idx) => (
                        <Badge key={idx} variant="outline">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Button variant="cta" size="lg">
                    Request Quote
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Transform Your Space?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Contact us today for a free consultation and personalized quote for your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="cta" size="xl">
              Get Free Quote
            </Button>
            <Button variant="outline" size="xl">
              View Gallery
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;