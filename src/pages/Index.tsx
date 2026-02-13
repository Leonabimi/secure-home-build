import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ArrowRight, Shield, Award, Users, Phone, Star, CheckCircle, Wrench, Clock, Heart, Mail, MapPin, Send, Thermometer, Volume2, Settings, HammerIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import heroImage from '@/assets/hero-windows-doors.jpg';
import plasticWindowsImg from '@/assets/plastic-windows.jpg';
import plasticDoorsImg from '@/assets/plastic-doors.jpg';
import woodenDoorsImg from '@/assets/wooden-doors.jpg';
import aluminumShuttersImg from '@/assets/aluminum-shutters.jpg';

const Index = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Mesazhi u dërgua!",
      description: "Faleminderit që na kontaktuat. Do t'ju përgjigjemi brenda 24 orëve.",
    });
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const features = [
    { icon: Shield, title: 'Cilësi Premium', description: 'Vetëm materialet më të mira dhe kontroll i rreptë i cilësisë' },
    { icon: Award, title: '19+ Vite Përvojë', description: 'Histori e dëshmuar e ekselencës dhe besueshmërisë' },
    { icon: Users, title: '5,000+ Klientë', description: 'Të besuar nga pronarët e shtëpive dhe bizneset' },
    { icon: Wrench, title: 'Instalim Profesional', description: 'Instalim profesional dhe garanci gjithëpërfshirëse' }
  ];

  const products = [
    {
      title: 'Dritare Plastike',
      image: plasticWindowsImg,
      description: 'Dritare PVC me efikasitet energjetik, izolim superior dhe qëndrueshmëri të lartë.',
      benefits: ['Xham i dyfishtë me efikasitet energjetik', 'Korniza PVC rezistente ndaj motit', 'Mirëmbajtje e ulët', 'Izolim akustik']
    },
    {
      title: 'Dyer Plastike',
      image: plasticDoorsImg,
      description: 'Dyer hyrëse të qëndrueshme dhe elegante për shtëpi dhe biznese.',
      benefits: ['Siguri superiore', 'Izolim termik', 'Ngjyra rezistente ndaj zbehjes', 'Lehtë për t\'u pastruar']
    },
    {
      title: 'Dyer Druri',
      image: woodenDoorsImg,
      description: 'Dyer druri premium të punuara nga materialet më të mira për hyrje elegante.',
      benefits: ['Bukuri natyrore', 'Dizajn i personalizueshëm', 'Qëndrueshmëri afatgjatë', 'Rrit vlerën e pronës']
    },
    {
      title: 'Roletne Alumini',
      image: aluminumShuttersImg,
      description: 'Roletne moderne për privatësi, siguri dhe stil bashkëkohor.',
      benefits: ['Kontroll i privatësisë', 'Mbrojtje sigurie', 'Rezistencë ndaj motit', 'Opsione me motor']
    }
  ];

  const services = [
    {
      icon: Settings,
      title: 'Riparim Dritaresh',
      description: 'Riparojmë të gjitha llojet e dritareve plastike - nga ndërrimi i xhamave, mekanizmave të hapjes, deri te izolimi i plotë.',
    },
    {
      icon: HammerIcon,
      title: 'Riparim Dyersh',
      description: 'Shërbim i plotë për riparimin e dyerve plastike dhe të drurit - bravat, mentesha, panele dhe restaurim.',
    },
    {
      icon: Wrench,
      title: 'Riparim Roletnash',
      description: 'Riparim dhe mirëmbajtje e roletnave të aluminit - motorë, shirita, mekanizma dhe zëvendësim pjesësh.',
    },
  ];

  const stats = [
    { icon: Clock, value: '19+', label: 'Vite Përvojë' },
    { icon: Users, value: '5,000+', label: 'Klientë të Kënaqur' },
    { icon: Award, value: '500+', label: 'Projekte të Përfunduara' },
    { icon: Shield, value: '100%', label: 'Garanci Cilësie' }
  ];

  const testimonials = [
    { name: 'Arben Krasniqi', rating: 5, text: 'Cilësi e jashtëzakonshme dhe shërbim profesional. Dritaret e reja e kanë transformuar shtëpinë tonë!' },
    { name: 'Fjolla Berisha', rating: 5, text: 'Ekipi i instalimit ishte shumë profesional dhe rezultatet tejkaluan pritshmëritë tona.' },
    { name: 'Driton Gashi', rating: 5, text: 'Vlerë e shkëlqyer për paratë. Dyert e drurit janë absolutisht të bukura dhe të punuara mirë.' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="DEKORI - Dritare dhe Dyer" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-6 text-sm px-4 py-1.5">
              Që nga viti 2005 • Halil Habimi
            </Badge>
            <h1 className="text-5xl lg:text-7xl font-bold text-foreground mb-6 leading-tight tracking-tight">
              Dritare, Dyer
              <span className="bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent"> & Roletne</span>
              <span className="block text-3xl lg:text-4xl mt-2 font-medium text-muted-foreground">me cilësi premium</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl leading-relaxed">
              Transformojeni hapësirën tuaj me dritare plastike, dyer plastike e druri, dhe roletne alumini të prodhuara me kujdes nga DEKORI. Cilësi, qëndrueshmëri dhe stil në çdo produkt.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="cta" size="xl" asChild className="group">
                <a href="#contact">
                  Kërkoni Ofertë Falas
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </Button>
              <Button variant="outline" size="xl" asChild className="group backdrop-blur-sm hover:border-primary/50">
                <a href="#products">
                  Shiko Produktet
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Pse të zgjidhni
              <span className="bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent"> DEKORI</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ofrojmë cilësi të jashtëzakonshme dhe shërbim të mbështetur nga pothuajse dy dekada përvojë.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center border-none shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-background">
                <CardContent className="pt-8 pb-6">
                  <div className="bg-gradient-to-br from-primary/15 to-primary/5 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="secondary" className="mb-4">Produktet Tona</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Gamë e Plotë Produktesh</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Zbuloni koleksionin tonë gjithëpërfshirës të dritareve, dyerve dhe roletnave të dizajnuara për komoditetin, sigurinë dhe stilin e shtëpisë suaj.
            </p>
          </div>

          <div className="space-y-20">
            {products.map((product, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="relative group rounded-2xl overflow-hidden shadow-xl">
                    <img src={product.image} alt={product.title} className="w-full h-80 lg:h-96 object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                  </div>
                </div>
                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <Badge variant="outline" className="mb-4">{product.title}</Badge>
                  <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">{product.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{product.description}</p>
                  <ul className="space-y-3 mb-8">
                    {product.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="cta" size="lg" asChild>
                    <a href="#contact">
                      Kërkoni Ofertë
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services / Repair Section */}
      <section id="services" className="py-20 bg-gradient-to-br from-primary/5 via-background to-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="secondary" className="mb-4">Shërbimet</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Shërbime <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Riparimi</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Përveç prodhimit, ofrojmë edhe shërbime profesionale të riparimit për dritare, dyer dhe roletne alumini.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-background relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-primary/60"></div>
                <CardContent className="pt-8 pb-6">
                  <div className="bg-gradient-to-br from-primary/15 to-primary/5 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                  <Button variant="outline" size="sm" asChild className="hover:border-primary/50 hover:text-primary">
                    <a href="#contact">
                      Kontaktoni
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="secondary" className="mb-4">Rreth Nesh</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              <span className="bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent">
                Ekselencë që nga 2005
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Nën udhëheqjen e Halil Habimit, DEKORI u themelua si biznes familjar me misionin për të ofruar cilësi të jashtëzakonshme në dritare, dyer dhe roletne.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center border-none shadow-md bg-secondary/50 hover:shadow-lg transition-all duration-300">
                <CardContent className="pt-6 pb-4">
                  <stat.icon className="w-7 h-7 text-primary mx-auto mb-3" />
                  <div className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Historia Jonë</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  E themeluar në vitin 2005 nga sipërmarrësi vizionar Halil Habimi, DEKORI filloi si biznes familjar me një mision të thjeshtë por të fuqishëm: t'u ofrojë pronarëve të shtëpive dhe bizneseve dritare e dyer me cilësi të jashtëzakonshme.
                </p>
                <p>
                  Nën udhëheqjen e Halilit, ne kemi rritur në një lider të besuar të industrisë, duke zgjeruar gamën tonë të produkteve duke përfshirë dritare plastike, dyer plastike, dyer druri dhe roletne alumini.
                </p>
                <p>
                  Sot, DEKORI qëndron si më shumë se thjesht një prodhues – ne jemi partnerët tuaj në krijimin e zgjidhjeve të bukura, të sigurta dhe me efikasitet energjetik.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: Shield, title: 'Cilësi Para Së Gjithash', description: 'Përdorim vetëm materiale premium dhe kontroll rigoroz cilësie.' },
                { icon: Users, title: 'Fokus te Klienti', description: 'Klientët janë në qendër të gjithçkaje që bëjmë.' },
                { icon: Wrench, title: 'Mjeshtëri Eksperte', description: 'Artizanët tanë sjellin dekada përvojë në çdo projekt.' },
                { icon: Heart, title: 'Partneritet i Besueshëm', description: 'Ndërtojmë marrëdhënie afatgjata bazuar në besim.' }
              ].map((value, index) => (
                <Card key={index} className="border-none shadow-sm bg-secondary/30">
                  <CardContent className="p-5">
                    <div className="bg-primary/10 p-2.5 rounded-lg w-fit mb-3">
                      <value.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-1.5 text-sm">{value.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Çfarë Thonë Klientët Tanë</h2>
            <p className="text-lg text-muted-foreground">Mos na besoni vetëm neve – dëgjoni nga klientët tanë të kënaqur.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-background">
                <CardContent className="pt-8 pb-6">
                  <div className="flex items-center justify-center mb-6">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic text-center leading-relaxed">"{testimonial.text}"</p>
                  <div className="text-center">
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="w-8 h-0.5 bg-gradient-to-r from-primary to-primary/60 mx-auto mt-2"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="secondary" className="mb-4">Kontakti</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Na Kontaktoni</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Jeni gati të transformoni hapësirën tuaj? Kontaktoni ekspertët tanë për një konsultë falas.
            </p>
          </div>

          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { icon: Phone, title: 'Telefoni', details: ['+383 49 257 164', '+383 44 257 164'], sub: 'Thirrni për ndihmë të menjëhershme' },
              { icon: Mail, title: 'Email', details: ['abimileon.com'], sub: 'Dërgoni pyetjet tuaja' },
              { icon: MapPin, title: 'Adresa', details: ['Kosovë'], sub: 'Vizitoni sallonin tonë' },
              { icon: Clock, title: 'Orari', details: ['Hën - Pre: 08:00 - 18:00', 'Sht: 09:00 - 16:00'], sub: 'E dielë: mbyllur' }
            ].map((info, index) => (
              <Card key={index} className="text-center border-none shadow-md hover:shadow-lg transition-all duration-300 bg-secondary/50">
                <CardContent className="pt-6 pb-4">
                  <div className="bg-gradient-to-br from-primary/15 to-primary/5 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <info.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
                  {info.details.map((d, i) => (
                    <p key={i} className="text-sm text-foreground font-medium">{d}</p>
                  ))}
                  <p className="text-xs text-muted-foreground mt-2">{info.sub}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-foreground">Dërgoni Mesazh</CardTitle>
                <p className="text-muted-foreground">Plotësoni formularin dhe do t'ju përgjigjemi brenda 24 orëve.</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Emri i Plotë</Label>
                      <Input id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Emri juaj" />
                    </div>
                    <div>
                      <Label htmlFor="phone">Numri i Telefonit</Label>
                      <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="Numri juaj" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">Email Adresa</Label>
                    <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="email@shembull.com" />
                  </div>
                  <div>
                    <Label htmlFor="subject">Subjekti</Label>
                    <Input id="subject" name="subject" value={formData.subject} onChange={handleChange} required placeholder="Si mund t'ju ndihmojmë?" />
                  </div>
                  <div>
                    <Label htmlFor="message">Mesazhi</Label>
                    <Textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={4} placeholder="Tregoni për projektin tuaj..." />
                  </div>
                  <Button type="submit" variant="cta" size="lg" className="w-full">
                    <Send className="w-4 h-4" />
                    Dërgo Mesazhin
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Map + Quick Quote */}
            <div className="space-y-8">
              <Card className="overflow-hidden shadow-lg">
                <CardContent className="p-0">
                  <div className="w-full h-56 bg-gradient-to-br from-primary/15 to-primary/5 flex items-center justify-center">
                    <div className="text-center text-primary">
                      <MapPin className="w-12 h-12 mx-auto mb-2" />
                      <p className="font-semibold">Harta Interaktive</p>
                      <p className="text-sm opacity-70">Vizitoni sallonin tonë</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-foreground mb-2">Vizitoni Sallonin Tonë</h3>
                    <p className="text-sm text-muted-foreground mb-4">Ejani shikoni produktet personalisht dhe bisedoni me ekspertët tanë.</p>
                    <Button variant="outline" className="w-full">Merr Udhëzime</Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-primary/5 to-primary/10 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">Keni nevojë për ofertë?</h3>
                  <p className="text-muted-foreground mb-4">Thirrni drejtpërdrejt për ndihmë të menjëhershme.</p>
                  <div className="space-y-3">
                    <Button variant="cta" className="w-full" asChild>
                      <a href="tel:+38349257164">
                        <Phone className="w-4 h-4" />
                        Thirr +383 49 257 164
                      </a>
                    </Button>
                    <Button variant="outline" className="w-full" asChild>
                      <a href="tel:+38344257164">
                        <Phone className="w-4 h-4" />
                        Thirr +383 44 257 164
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Gati për të Transformuar Hapësirën Tuaj?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Na kontaktoni sot për konsultë falas dhe ofertë të personalizuar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="cta" size="xl" asChild>
              <a href="#contact">
                <Phone className="w-5 h-5" />
                Kërkoni Ofertë Falas
              </a>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <a href="tel:+38349257164">
                <Phone className="w-5 h-5" />
                Thirr +383 49 257 164
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
