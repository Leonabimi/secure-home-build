import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Users, Clock, Wrench, Shield, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Clock, value: '19+', label: 'Years of Experience' },
    { icon: Users, value: '5,000+', label: 'Happy Customers' },
    { icon: Award, value: '500+', label: 'Projects Completed' },
    { icon: Shield, value: '100%', label: 'Quality Guarantee' }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Quality First',
      description: 'We use only premium materials and employ rigorous quality control processes to ensure every product meets our high standards.'
    },
    {
      icon: Users,
      title: 'Customer Focus',
      description: 'Our customers are at the heart of everything we do. We listen, understand, and deliver solutions that exceed expectations.'
    },
    {
      icon: Wrench,
      title: 'Expert Craftsmanship',
      description: 'Our skilled artisans and technicians bring decades of experience to every project, ensuring precision and attention to detail.'
    },
    {
      icon: Heart,
      title: 'Trusted Partnership',
      description: 'We build lasting relationships based on trust, reliability, and transparent communication throughout your project.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary to-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">About DEKORI</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              <span className="bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent">
                Crafting Excellence Since 2005
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We are a leading manufacturer specializing in high-quality plastic windows, 
              doors, wooden doors, and aluminum shutters. Under the leadership of Halil Habimi, 
              we serve customers with dedication, expertise, and unwavering commitment to excellence.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center border-none shadow-sm bg-card/50">
                <CardContent className="pt-6">
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2005 by visionary entrepreneur Halil Habimi, DEKORI began as a family business 
                  with a simple yet powerful mission: to provide homeowners and businesses with exceptional 
                  quality windows and doors that seamlessly combine functionality, durability, and aesthetic appeal.
                </p>
                <p>
                  Under Halil's leadership, we have grown into a trusted industry leader, expanding our product 
                  range to include premium plastic windows, elegant plastic doors, handcrafted wooden doors, 
                  and innovative aluminum shutters. Our commitment to innovation, quality, and customer satisfaction 
                  has remained the cornerstone of our success throughout our remarkable journey.
                </p>
                <p>
                  Today, DEKORI stands as more than just a manufacturer – we are your partners in creating 
                  beautiful, secure, and energy-efficient solutions that enhance your living and working spaces. 
                  Every product we create reflects Halil Habimi's dedication to excellence and our unwavering 
                  commitment to customer satisfaction.
                </p>
              </div>
              <Button variant="cta" className="mt-6">
                Learn More About Our Process
              </Button>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg flex items-center justify-center">
                <div className="text-center text-primary">
                  <Wrench className="w-24 h-24 mx-auto mb-4" />
                  <p className="text-lg font-semibold">Expert Craftsmanship</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These core principles guide every decision we make and every product we create.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-none shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <value.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {value.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose DEKORI?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                With nearly two decades of experience under Halil Habimi's leadership, we deliver exceptional quality and service.
              </p>
            </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Premium Quality</h3>
              <p className="text-muted-foreground">
                We source the finest materials and employ advanced manufacturing techniques to ensure 
                every product meets the highest quality standards.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Expert Team</h3>
              <p className="text-muted-foreground">
                Our experienced professionals provide expert consultation, precise installation, 
                and ongoing support throughout your project.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Warranty Protection</h3>
              <p className="text-muted-foreground">
                All our products come with comprehensive warranties, giving you peace of mind 
                and confidence in your investment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Contact us today to discuss your needs and discover how we can help transform your space.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="cta" size="xl">
              Get Free Consultation
            </Button>
            <Button variant="outline" size="xl">
              View Our Work
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;