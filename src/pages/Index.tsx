import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  ArrowRight, Shield, Award, Users, Phone, Star, Wrench, Clock, Mail, MapPin, Send,
  Sparkles, Quote, Layers, DoorOpen, DoorClosed, Blinds, Hammer, Settings,
  ChevronLeft, ChevronRight, CheckCircle2,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Reveal from '@/components/Reveal';
import Counter from '@/components/Counter';

import heroVilla from '@/assets/hero-villa.jpg';
import plasticWindowsImg from '@/assets/plastic-windows.jpg';
import plasticDoorsImg from '@/assets/plastic-doors.jpg';
import woodenDoorsImg from '@/assets/wooden-doors.jpg';
import aluminumShuttersImg from '@/assets/aluminum-shutters.jpg';
import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';
import project4 from '@/assets/project-4.jpg';

const Index = () => {
  const { toast } = useToast();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [activeFilter, setActiveFilter] = useState<'all' | 'windows' | 'doors' | 'shutters'>('all');
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: 'Mesazhi u dërgua!', description: "Faleminderit. Do t'ju kontaktojmë brenda 24 orëve." });
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const stats = [
    { value: 19, suffix: '+', label: 'Vite Përvojë' },
    { value: 5000, suffix: '+', label: 'Klientë të Kënaqur' },
    { value: 850, suffix: '+', label: 'Projekte të Përfunduara' },
    { value: 100, suffix: '%', label: 'Garanci Cilësie' },
  ];

  const services = [
    { icon: Layers, title: 'Dritare PVC', desc: 'Profile premium me xham të dyfishtë, izolim termik dhe akustik superior.' },
    { icon: Sparkles, title: 'Dritare Alumini', desc: 'Sisteme moderne me korniza të holla për arkitekturë bashkëkohore.' },
    { icon: Shield, title: 'Dyer Sigurie', desc: 'Dyer të blinduara me bravë multi-pikësh dhe certifikim europian.' },
    { icon: DoorClosed, title: 'Dyer të Brendshme', desc: 'Dizajne elegante në druri natyral, të personalizueshme sipas dëshirës.' },
    { icon: Blinds, title: 'Roletne Alumini', desc: 'Roletne me motor dhe komandim inteligjent për privatësi e siguri.' },
    { icon: DoorOpen, title: 'Sisteme Xhami', desc: 'Xhama të mëdha panoramike, ndarëse dhe fasada moderne.' },
    { icon: Hammer, title: 'Instalim Profesional', desc: 'Ekipi ynë i certifikuar siguron instalim të përpiktë dhe garanci.' },
    { icon: Settings, title: 'Riparime', desc: 'Servisim i shpejtë për dritare, dyer dhe roletne të çdo lloji.' },
  ];

  const projects = [
    { img: heroVilla, title: 'Vila Moderne', cat: 'windows', tag: 'Dritare Panoramike', span: 'md:col-span-2 md:row-span-2' },
    { img: project1, title: 'Hyrje Premium', cat: 'doors', tag: 'Dyer Sigurie' },
    { img: project2, title: 'Roletne Alumini', cat: 'shutters', tag: 'Roletne me Motor' },
    { img: project3, title: 'Salloni Panoramik', cat: 'windows', tag: 'Xham Panoramik' },
    { img: project4, title: 'Dyer Druri', cat: 'doors', tag: 'Dyer Druri Natyral' },
    { img: plasticWindowsImg, title: 'Apartament Modern', cat: 'windows', tag: 'PVC Premium' },
    { img: aluminumShuttersImg, title: 'Vila Familjare', cat: 'shutters', tag: 'Roletne Alumini' },
  ];

  const filterLabels: Record<string, string> = {
    all: 'Të Gjitha', windows: 'Dritare', doors: 'Dyer', shutters: 'Roletne',
  };
  const filteredProjects = activeFilter === 'all' ? projects : projects.filter((p) => p.cat === activeFilter);

  const products = [
    { title: 'Dritare PVC', image: plasticWindowsImg, desc: 'Profile premium gjerman me efikasitet të lartë energjetik.', features: ['Xham 4-stinor', 'U-value 0.8', 'Garanci 10 vjet'] },
    { title: 'Dyer Hyrëse', image: plasticDoorsImg, desc: 'Siguri maksimale me estetikë moderne për shtëpinë tuaj.', features: ['Bravë multi-pikë', 'Izolim termik', 'Dizajn i personalizueshëm'] },
    { title: 'Dyer Druri', image: woodenDoorsImg, desc: 'Bukuri natyrore dhe mjeshtëri artizanale për hyrje elegante.', features: ['Druri masiv', 'Finish premium', 'Personalizim total'] },
    { title: 'Roletne Alumini', image: aluminumShuttersImg, desc: 'Privatësi, siguri dhe stil me sisteme moderne të aluminit.', features: ['Motor inteligjent', 'Komandim me telekomandë', 'Anti-vandalizëm'] },
  ];

  const testimonials = [
    { name: 'Arben Krasniqi', role: 'Pronar Vile, Prishtinë', text: 'Cilësi e jashtëzakonshme dhe shërbim profesional. Dritaret e reja e kanë transformuar plotësisht shtëpinë tonë. Izolimi është i pakrahasueshëm.', rating: 5 },
    { name: 'Fjolla Berisha', role: 'Arkitekte, Prizren', text: 'Si arkitekte, kam punuar me shumë furnizues. DEKORI dallon për saktësinë, cilësinë dhe respektimin e afateve. Partneri im i parapëlqyer.', rating: 5 },
    { name: 'Driton Gashi', role: 'Investitor, Pejë', text: 'Vlerë e shkëlqyer për paratë. Roletnat dhe dyert janë të pakrahasueshme. Ekipi i instalimit ishte mjaft profesional.', rating: 5 },
    { name: 'Albulena Hoxha', role: 'Pronare, Gjakovë', text: 'Halili dhe ekipi i tij e bënë procesin shumë të lehtë. Rezultati përfundimtar tejkaloi pritshmëritë tona.', rating: 5 },
  ];

  const partners = ['VEKA', 'REHAU', 'SCHÜCO', 'ALIPLAST', 'ROTO', 'SIEGENIA', 'MACO', 'GU'];

  return (
    <div className="bg-background overflow-x-hidden">
      {/* HERO */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal">
        <motion.div style={{ y: heroY }} className="absolute inset-0 scale-110">
          <img src={heroVilla} alt="DEKORI - Vila moderne me dritare premium" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/60 to-charcoal" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--primary)/0.18),transparent_60%)]" />
        </motion.div>

        {/* floating elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl animate-float-soft" />
          <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-primary/5 blur-3xl animate-float-soft" style={{ animationDelay: '2s' }} />
        </div>

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 text-sm text-white/90"
            >
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              Që nga 2005 • Halil Habimi
            </motion.div>

            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.05] tracking-tight">
              Dritare, Dyer
              <br />
              <span className="text-gradient-gold">& Roletne</span>
              <br />
              <span className="text-3xl md:text-4xl lg:text-5xl font-light text-white/70 italic">
                me cilësi premium
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl leading-relaxed">
              Sisteme premium europiane për shtëpi dhe biznese moderne. Cilësi, qëndrueshmëri dhe stil
              i pakrahasueshëm — të prodhuara dhe instaluara me kujdes nga DEKORI.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="cta" size="xl" className="group rounded-full" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Kërkoni Ofertë
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="glass" size="xl" className="rounded-full text-white border-white/20" onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}>
                Shiko Projektet
              </Button>
            </div>

            {/* Mini stats inline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="grid grid-cols-3 gap-6 mt-16 max-w-xl"
            >
              {stats.slice(0, 3).map((s, i) => (
                <div key={i} className="border-l border-white/10 pl-4">
                  <div className="text-3xl md:text-4xl font-display font-bold text-white">
                    <Counter to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="text-xs text-white/60 mt-1">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-xs flex flex-col items-center gap-2"
        >
          <span>Shfletoni</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="w-px h-8 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </section>

      {/* PARTNERS MARQUEE */}
      <section className="py-10 bg-charcoal border-y border-white/5 overflow-hidden">
        <p className="text-center text-xs uppercase tracking-[0.3em] text-white/40 mb-6">Partnerët tanë premium</p>
        <div className="relative overflow-hidden">
          <div className="flex marquee-track gap-16 whitespace-nowrap">
            {[...partners, ...partners].map((p, i) => (
              <span key={i} className="font-display text-3xl md:text-4xl font-bold text-white/30 hover:text-primary transition-colors">
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Shërbimet</Badge>
              <h2 className="font-display text-4xl md:text-6xl font-bold mb-5">
                Zgjidhje <span className="text-gradient-gold italic">premium</span> për çdo hapësirë
              </h2>
              <p className="text-lg text-muted-foreground">
                Nga konceptimi te instalimi — ofrojmë gamë të plotë shërbimesh me cilësi europiane.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((s, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="group relative h-full p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition-all duration-500 hover:shadow-[var(--shadow-soft)] overflow-hidden"
                >
                  <div className="absolute inset-0 bg-[image:var(--gradient-gold)] opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500" />
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                      <s.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="font-display text-xl font-semibold mb-2">{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS - MASONRY */}
      <section id="projects" className="py-24 md:py-32 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
              <div className="max-w-xl">
                <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Portfolio</Badge>
                <h2 className="font-display text-4xl md:text-6xl font-bold">
                  Projektet <span className="text-gradient-gold italic">tona</span>
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(filterLabels) as Array<keyof typeof filterLabels>).map((k) => (
                  <button
                    key={k}
                    onClick={() => setActiveFilter(k as any)}
                    className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                      activeFilter === k
                        ? 'bg-charcoal text-charcoal-foreground shadow-lg'
                        : 'bg-background border border-border hover:border-primary/40'
                    }`}
                  >
                    {filterLabels[k]}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] md:auto-rows-[240px] gap-4">
            {filteredProjects.map((p, i) => (
              <motion.div
                key={`${p.title}-${i}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer ${p.span || ''}`}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.2s] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  <span className="text-xs uppercase tracking-widest text-primary mb-1 opacity-0 group-hover:opacity-100 group-hover:-translate-y-0 translate-y-2 transition-all duration-500">
                    {p.tag}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-semibold">{p.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Produktet</Badge>
              <h2 className="font-display text-4xl md:text-6xl font-bold">
                Gamë e <span className="text-gradient-gold italic">plotë</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {products.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -8 }} className="group relative rounded-3xl overflow-hidden bg-charcoal text-white h-[420px]">
                  <img src={p.image} alt={p.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-transparent" />
                  <div className="relative h-full p-8 flex flex-col justify-end">
                    <h3 className="font-display text-3xl font-bold mb-2">{p.title}</h3>
                    <p className="text-white/70 mb-4 max-w-md">{p.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {p.features.map((f, j) => (
                        <span key={j} className="text-xs glass px-3 py-1 rounded-full text-white/90">
                          {f}
                        </span>
                      ))}
                    </div>
                    <a href="#contact" className="inline-flex items-center gap-2 text-primary font-medium text-sm group/link">
                      Mëso më shumë
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BANNER */}
      <section className="py-20 bg-charcoal text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.15),transparent_70%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div>
                  <div className="font-display text-5xl md:text-6xl font-bold text-gradient-gold mb-2">
                    <Counter to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="text-sm text-white/60 uppercase tracking-widest">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative">
              <img src={project3} alt="Punëtoria DEKORI" className="rounded-3xl shadow-[var(--shadow-elegant)]" loading="lazy" />
              <div className="absolute -bottom-6 -right-6 glass-dark rounded-2xl p-6 max-w-[220px] hidden md:block">
                <div className="font-display text-3xl text-gradient-gold font-bold">19+</div>
                <div className="text-sm text-white/80">vite duke ndërtuar besim me ekselencë.</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Rreth Nesh</Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Mjeshtëri europiane, <span className="text-gradient-gold italic">vlera familjare</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I themeluar nga <strong className="text-foreground">Halil Habimi</strong> në vitin 2005, DEKORI është rritur
              nga një atelier familjare në një lider të industrisë në Kosovë, duke kombinuar artizanatin tradicional me teknologjinë moderne europiane.
            </p>
            <div className="space-y-4 mb-8">
              {[
                'Materiale premium nga prodhuesit më të mirë europianë',
                'Ekip i certifikuar me dekada përvojë',
                'Garanci e zgjeruar deri në 10 vjet',
                'Konsultë falas dhe matje në vendngjarje',
              ].map((t, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-foreground">{t}</span>
                </div>
              ))}
            </div>
            <Button variant="cta" size="lg" className="rounded-full" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Bisedo me ekspertin
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS SLIDER */}
      <section className="py-24 md:py-32 bg-charcoal text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,hsl(var(--primary)/0.12),transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="outline" className="mb-4 border-primary/40 text-primary">Klientët</Badge>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-12">
            Çfarë <span className="text-gradient-gold italic">thonë</span>
          </h2>

          <div className="relative min-h-[280px]">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={false}
                animate={{ opacity: i === activeTestimonial ? 1 : 0, y: i === activeTestimonial ? 0 : 20 }}
                transition={{ duration: 0.5 }}
                className={`${i === activeTestimonial ? 'relative' : 'absolute inset-0 pointer-events-none'}`}
              >
                <Quote className="w-12 h-12 text-primary mx-auto mb-6 opacity-60" />
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl font-light italic text-white/90 leading-relaxed mb-8 max-w-3xl mx-auto">
                  "{t.text}"
                </p>
                <div className="font-display text-lg font-semibold">{t.name}</div>
                <div className="text-sm text-white/60">{t.role}</div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              onClick={() => setActiveTestimonial((p) => (p - 1 + testimonials.length) % testimonials.length)}
              className="w-11 h-11 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition-colors"
              aria-label="I mëparshmi"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`h-1.5 rounded-full transition-all ${i === activeTestimonial ? 'w-8 bg-primary' : 'w-1.5 bg-white/30'}`}
                  aria-label={`Dëshmia ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => setActiveTestimonial((p) => (p + 1) % testimonials.length)}
              className="w-11 h-11 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition-colors"
              aria-label="Tjetri"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[image:var(--gradient-gold)] opacity-10" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Gati për një shtëpi <span className="text-gradient-gold italic">premium</span>?
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Konsultë falas, matje në vendngjarje dhe ofertë e personalizuar brenda 24 orëve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="cta" size="xl" className="rounded-full" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
                <Phone className="w-5 h-5" />
                Kërkoni Ofertë Falas
              </Button>
              <Button variant="charcoal" size="xl" className="rounded-full" asChild>
                <a href="tel:+38349257164">+383 49 257 164</a>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 md:py-32 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Kontakti</Badge>
              <h2 className="font-display text-4xl md:text-6xl font-bold">
                Le të <span className="text-gradient-gold italic">flasim</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {[
              { icon: Phone, title: 'Telefon', val: '+383 49 257 164', sub: '+383 44 257 164', href: 'tel:+38349257164' },
              { icon: Mail, title: 'Email', val: 'abimileon.com', sub: 'Përgjigjemi brenda 24h', href: 'mailto:info@dekori.com' },
              { icon: MapPin, title: 'Adresa', val: 'Kosovë', sub: 'Vizitoni sallonin tonë' },
              { icon: Clock, title: 'Orari', val: 'Hën-Pre 08:00-18:00', sub: 'Sht 09:00-16:00' },
            ].map((c, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <a
                  href={c.href || '#'}
                  className="block group p-6 rounded-2xl bg-background border border-border hover:border-primary/40 hover:shadow-[var(--shadow-soft)] transition-all duration-500 h-full"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                    <c.icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{c.title}</div>
                  <div className="font-semibold mb-1">{c.val}</div>
                  <div className="text-xs text-muted-foreground">{c.sub}</div>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <Reveal className="lg:col-span-3">
              <Card className="border-none shadow-[var(--shadow-soft)] rounded-3xl overflow-hidden">
                <CardContent className="p-8 md:p-10">
                  <h3 className="font-display text-2xl font-bold mb-2">Kërkoni një ofertë</h3>
                  <p className="text-muted-foreground mb-6 text-sm">Plotësoni formularin dhe ekipi ynë do t'ju kontaktojë shpejt.</p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-xs">Emri *</Label>
                        <Input id="name" name="name" value={formData.name} onChange={handleChange} required className="mt-1.5 h-11 rounded-xl" />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-xs">Telefon</Label>
                        <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} className="mt-1.5 h-11 rounded-xl" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-xs">Email *</Label>
                      <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required className="mt-1.5 h-11 rounded-xl" />
                    </div>
                    <div>
                      <Label htmlFor="subject" className="text-xs">Subjekti *</Label>
                      <Input id="subject" name="subject" value={formData.subject} onChange={handleChange} required className="mt-1.5 h-11 rounded-xl" />
                    </div>
                    <div>
                      <Label htmlFor="message" className="text-xs">Mesazhi *</Label>
                      <Textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={4} className="mt-1.5 rounded-xl" />
                    </div>
                    <Button type="submit" variant="cta" size="lg" className="w-full rounded-xl">
                      <Send className="w-4 h-4" /> Dërgo Kërkesën
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={0.2} className="lg:col-span-2">
              <div className="space-y-4 h-full">
                <Card className="border-none shadow-[var(--shadow-soft)] rounded-3xl overflow-hidden">
                  <iframe
                    title="DEKORI Location"
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d93085.7!2d21.1!3d42.66!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDLCsDM5JzM2LjAiTiAyMcKwMTAnMDAuMCJF!5e0!3m2!1sen!2s!4v1700000000000"
                    width="100%"
                    height="280"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </Card>
                <Card className="border-none rounded-3xl bg-charcoal text-white p-6">
                  <h4 className="font-display text-xl font-semibold mb-3">Thirrje e drejtpërdrejtë</h4>
                  <p className="text-sm text-white/70 mb-5">Për pyetje urgjente ose oferta të shpejta.</p>
                  <div className="space-y-2.5">
                    <a href="tel:+38349257164" className="flex items-center gap-3 glass rounded-xl px-4 py-3 hover:bg-primary/20 transition-colors">
                      <Phone className="w-4 h-4 text-primary" />
                      <span className="font-medium">+383 49 257 164</span>
                    </a>
                    <a href="tel:+38344257164" className="flex items-center gap-3 glass rounded-xl px-4 py-3 hover:bg-primary/20 transition-colors">
                      <Phone className="w-4 h-4 text-primary" />
                      <span className="font-medium">+383 44 257 164</span>
                    </a>
                  </div>
                </Card>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
