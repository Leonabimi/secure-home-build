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
              <span className="bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent"> Doors & Shutters</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
              Transform your space with our expertly crafted plastic windows, doors, wooden doors, 
              and aluminum shutters. Led by Halil Habimi, delivering quality, durability, and style in every product.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="cta" size="xl" asChild className="group">
                <Link to="/contact">
                  Get Free Quote
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild className="group hover:border-primary/50 hover:text-primary backdrop-blur-sm">
                <Link to="/products">
                  <span className="group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-primary/80 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    View Products
                  </span>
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
                Why Choose 
                <span className="bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent"> DEKORI</span>?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We deliver exceptional quality and service backed by nearly two decades of experience.
              </p>
            </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center border-none shadow-lg bg-gradient-to-br from-background via-background to-background/95 hover:shadow-xl hover:scale-105 transition-all duration-400 backdrop-blur-sm">
                <CardContent className="pt-8 pb-6">
                  <div className="bg-gradient-to-br from-primary/20 via-primary/15 to-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg hover:shadow-primary/20 transition-all duration-300">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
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
              <Card key={index} className="group cursor-pointer hover:shadow-2xl hover:shadow-primary/10 hover:scale-105 transition-all duration-500 border-none bg-gradient-to-br from-background to-background/95 backdrop-blur-sm">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent group-hover:from-primary/20"></div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white/90 backdrop-blur-sm rounded-full p-2">
                        <ArrowRight className="w-4 h-4 text-primary" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                      {product.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      {product.description}
                    </p>
                    <Button variant="outline" size="sm" asChild className="w-full group-hover:border-primary/50 group-hover:text-primary transition-all duration-300">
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
                <div className="bg-gradient-to-br from-primary/20 via-primary/15 to-primary/10 rounded-2xl p-8 text-center backdrop-blur-sm border border-primary/10 shadow-xl">
                  <div className="bg-gradient-to-br from-primary/30 to-primary/20 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Award className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Quality Guaranteed</h3>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    Every product comes with our comprehensive warranty and satisfaction guarantee.
                  </p>
                  <div className="grid grid-cols-2 gap-6 text-center">
                    <div className="bg-white/50 backdrop-blur-sm rounded-xl p-4 border border-primary/10">
                      <div className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">5-15</div>
                      <div className="text-sm text-muted-foreground font-medium">Year Warranty</div>
                    </div>
                    <div className="bg-white/50 backdrop-blur-sm rounded-xl p-4 border border-primary/10">
                      <div className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">100%</div>
                      <div className="text-sm text-muted-foreground font-medium">Satisfaction</div>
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
              <Card key={index} className="border-none shadow-lg bg-gradient-to-br from-background via-background to-background/95 hover:shadow-xl hover:scale-105 transition-all duration-400 backdrop-blur-sm">
                <CardContent className="pt-8 pb-6">
                  <div className="flex items-center justify-center mb-6">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current drop-shadow-sm" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic text-center leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="text-center">
                    <div className="font-semibold text-foreground text-lg">
                      {testimonial.name}
                    </div>
                    <div className="w-8 h-0.5 bg-gradient-to-r from-primary to-primary/60 mx-auto mt-2"></div>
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
              Call +38349257164
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;