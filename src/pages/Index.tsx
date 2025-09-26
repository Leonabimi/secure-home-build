import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Shield, Award, Users, Phone, Star, CheckCircle, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-windows-doors.jpg';
import plasticWindowsImg from '@/assets/plastic-windows.jpg';
import plasticDoorsImg from '@/assets/plastic-doors.jpg';
import woodenDoorsImg from '@/assets/wooden-doors.jpg';
import aluminumShuttersImg from '@/assets/aluminum-shutters.jpg';

const Index = () => {
  const features = [
    {
      icon: Shield,
      title: 'Premium Quality',
      description: 'Only the finest materials and rigorous quality control'
    },
    {
      icon: Award,
      title: '19+ Years Experience',
      description: 'Proven track record of excellence and reliability'
    },
    {
      icon: Users,
      title: '5,000+ Happy Customers',
      description: 'Trusted by homeowners and businesses nationwide'
    },
    {
      icon: Wrench,
      title: 'Expert Installation',
      description: 'Professional installation and comprehensive warranty'
    }
  ];

  const products = [
    {
      title: 'Plastic Windows',
      image: plasticWindowsImg,
      description: 'Energy-efficient PVC windows with superior insulation and durability.',
      href: '/products'
    },
    {
      title: 'Plastic Doors',
      image: plasticDoorsImg,
      description: 'Secure and stylish entrance doors for homes and businesses.',
      href: '/products'
    },
    {
      title: 'Wooden Doors',
      image: woodenDoorsImg,
      description: 'Premium wooden doors crafted for elegance and longevity.',
      href: '/products'
    },
    {
      title: 'Aluminum Shutters',
      image: aluminumShuttersImg,
      description: 'Modern roller blinds for privacy, security, and style.',
      href: '/products'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      rating: 5,
      text: 'Exceptional quality and professional service. Our new windows have transformed our home!'
    },
    {
      name: 'Mike Rodriguez',
      rating: 5,
      text: 'The installation team was professional and the results exceeded our expectations.'
    },
    {
      name: 'Emily Chen',
      rating: 5,
      text: 'Great value for money. The wooden doors are absolutely beautiful and well-crafted.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="ProWindows Manufacturing"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/50"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-6">
              Trusted Since 2005
            </Badge>
            <h1 className="text-5xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              Premium Windows,
              <span className="text-primary"> Doors & Shutters</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
              Transform your space with our expertly crafted plastic windows, doors, wooden doors, 
              and aluminum shutters. Quality, durability, and style in every product.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="cta" size="xl" asChild>
                <Link to="/contact">
                  Get Free Quote
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link to="/products">
                  View Products
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Why Choose ProWindows?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We deliver exceptional quality and service backed by nearly two decades of experience.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center border-none shadow-sm bg-background/50">
                <CardContent className="pt-6">
                  <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Our Product Range
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our comprehensive collection of windows, doors, and shutters designed 
              to enhance your home's comfort, security, and style.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <Card key={index} className="group cursor-pointer hover:shadow-lg transition-all duration-300">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {product.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 text-sm">
                      {product.description}
                    </p>
                    <Button variant="outline" size="sm" asChild className="w-full">
                      <Link to={product.href}>
                        Learn More
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="cta" size="lg" asChild>
              <Link to="/products">
                View All Products
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Excellence in Every Detail
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                From initial consultation to final installation, we ensure every aspect 
                of your project meets our exacting standards of quality and craftsmanship.
              </p>
              
              <div className="space-y-4">
                {[
                  'Premium materials and advanced manufacturing',
                  'Custom sizing and personalized solutions',
                  'Professional installation by certified experts',
                  'Comprehensive warranties on all products',
                  'Energy-efficient designs for cost savings',
                  '24/7 customer support and service'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8">
                <Button variant="cta" size="lg" asChild>
                  <Link to="/about">
                    Learn About Us
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg p-8 text-center">
                <Award className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-2">Quality Guaranteed</h3>
                <p className="text-muted-foreground mb-6">
                  Every product comes with our comprehensive warranty and satisfaction guarantee.
                </p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-primary">5-15</div>
                    <div className="text-sm text-muted-foreground">Year Warranty</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">100%</div>
                    <div className="text-sm text-muted-foreground">Satisfaction</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Don't just take our word for it - hear from our satisfied customers.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-none shadow-sm bg-background/50">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "{testimonial.text}"
                  </p>
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                </CardContent>
              </Card>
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
            Contact us today for a free consultation and personalized quote. 
            Let our experts help you choose the perfect solution for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="cta" size="xl" asChild>
              <Link to="/contact">
                <Phone className="w-5 h-5" />
                Get Free Quote
              </Link>
            </Button>
            <Button variant="outline" size="xl">
              <Phone className="w-5 h-5" />
              Call (555) 123-4567
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;