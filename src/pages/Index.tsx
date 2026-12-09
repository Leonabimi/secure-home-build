import { useRef, useState, type ReactNode } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowUpRight, Star, Phone, Mail, MapPin, Ruler, ShieldCheck, Timer, Layers, CalendarDays, Home, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { adSource, trackLead, whatsappLink } from '@/lib/tracking';
import Reveal from '@/components/Reveal';
import Counter from '@/components/Counter';
import { scrollToId } from '@/components/Navigation';

import heroVilla from '@/assets/hero-villa.jpg';
import heroWindowsDoors from '@/assets/hero-windows-doors.jpg';
import plasticWindowsImg from '@/assets/plastic-windows.jpg';
import plasticDoorsImg from '@/assets/plastic-doors.jpg';
import woodenDoorsImg from '@/assets/wooden-doors.jpg';
import aluminumShuttersImg from '@/assets/aluminum-shutters.jpg';
import project1 from '@/assets/project-1.jpg';
import project3 from '@/assets/project-3.jpg';
import houseA from '@/assets/projects/house-2022a.jpg';
import houseB from '@/assets/projects/house-2022b.jpg';
import houseC from '@/assets/projects/house-2022c.jpg';
import apartments from '@/assets/projects/apartments-2019.jpg';
import shopDoors from '@/assets/projects/shop-doors-2019.jpg';
import balconyDoor from '@/assets/projects/balcony-door-2019.jpg';
import shuttersReal from '@/assets/projects/shutters-2019.jpg';

const FOUNDED = 2005;
const CITY = 'Fushë Kosovë';
const EMAIL = 'halilhabimi@hotmail.com';

/* ---------- Content ---------- */

const products = [
  { title: 'Dritare PVC', image: plasticWindowsImg, desc: 'Me profile gjermane Salamander Brügmann, me xham të dyfishtë ose të trefishtë.', tags: ['Salamander Brügmann', 'Xham i dyfishtë/trefishtë', 'Garanci 10 vjet'], span: 'md:col-span-2 md:row-span-2' },
  { title: 'Dyer PVC', image: plasticDoorsImg, desc: 'Dyer hyrëse, dyer lokalesh dhe dyer rrëshqitëse për ballkon.', tags: ['Salamander', 'Rrëshqitëse'], span: '' },
  { title: 'Dyer druri', image: woodenDoorsImg, desc: 'Dru masiv, i punuar sipas porosisë.', tags: ['Dru masiv', 'Me porosi'], span: '' },
  { title: 'Rolete alumini', image: aluminumShuttersImg, desc: 'Rolete mbi dritare, me komandim manual ose me motor.', tags: ['Mbi dritare', 'Manual ose motor'], span: 'md:col-span-2' },
];

const services = ['Dritare PVC', 'Dyer PVC', 'Dyer rrëshqitëse për ballkon', 'Dritare me xhama fiks', 'Rolete alumini', 'Dyer druri', 'Montim profesional', 'Servisim dritaresh dhe roletash', 'Mekanizma për dritare'];

const process = [
  { title: 'Konsulta', desc: 'Na tregoni për projektin. Ju këshillojmë për profilin, xhamin dhe ngjyrën.' },
  { title: 'Matja në vend', desc: 'Tekniku ynë mat çdo hapje me saktësi milimetrike. Falas.' },
  { title: 'Oferta', desc: 'Brenda 24 orëve merrni ofertë të detajuar, me çmim për çdo element.' },
  { title: 'Prodhimi', desc: 'Çdo dritare dhe derë prodhohet në punëtorinë tonë sipas përmasave tuaja.' },
  { title: 'Montimi', desc: 'Montojmë, izolojmë fugat dhe pastrojmë. Garancia fillon nga dita e montimit.' },
];

type Category = 'all' | 'windows' | 'doors' | 'shutters';
const filterLabels: Record<Category, string> = { all: 'Të gjitha', windows: 'Dritare', doors: 'Dyer', shutters: 'Roletne' };

const projects: { img: string; title: string; cat: Exclude<Category, 'all'>; tag: string; year: number }[] = [
  { img: houseA, title: 'Shtëpi private', cat: 'windows', tag: 'Dritare dhe dyer Salamander', year: 2022 },
  { img: apartments, title: 'Ndërtesë banimi', cat: 'windows', tag: 'Dritare me xhama fiks dhe rolete', year: 2019 },
  { img: houseB, title: 'Shtëpi dykatëshe', cat: 'windows', tag: 'Dritare Salamander Brügmann', year: 2022 },
  { img: shopDoors, title: 'Lokal afarist', cat: 'doors', tag: 'Dyer dhe vitrina PVC', year: 2019 },
  { img: balconyDoor, title: 'Ballkon', cat: 'doors', tag: 'Derë rrëshqitëse', year: 2019 },
  { img: shuttersReal, title: 'Apartament', cat: 'shutters', tag: 'Rolete alumini mbi dritare', year: 2019 },
];

const faqs = [
  { q: 'Sa kushton një dritare PVC?', a: 'Çmimi varet nga përmasat, profili, lloji i xhamit dhe ngjyra. Pas matjes falas ju dërgojmë ofertë të detajuar brenda 24 orëve.' },
  { q: 'Çfarë profilesh përdorni?', a: 'Dritaret dhe dyert PVC i punojmë me profile gjermane Salamander Brügmann, me xham të dyfishtë ose të trefishtë sipas kërkesës.' },
  { q: 'A paguhet matja?', a: 'Jo. Konsulta dhe matja në vend janë falas, pa asnjë detyrim për porosi.' },
  { q: 'Sa zgjat prodhimi dhe montimi?', a: 'Afati varet nga madhësia e porosisë dhe nga lloji i produktit. Datën e saktë jua konfirmojmë bashkë me ofertën.' },
  { q: 'Çfarë garancie ofroni?', a: 'Garanci deri në 10 vjet. Kushtet e sakta për çdo produkt shënohen në ofertë dhe në kontratë.' },
  { q: 'A riparoni dritare që nuk i keni montuar ju?', a: 'Po. Bëjmë servisimin e dritareve dhe roletave të çdo lloji: mekanizma, gomina, brava dhe xhama.' },
  { q: 'A punoni me arkitektë dhe ndërtues?', a: 'Po. Punojmë me arkitektë, ndërtues dhe investitorë për objekte banimi dhe komerciale.' },
];


/* ---------- Building blocks ---------- */

const Chip = ({ children, dark = false }: { children: ReactNode; dark?: boolean }) => (
  <span
    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.82rem] ${
      dark ? 'border-white/20 bg-white/5 text-white/80 backdrop-blur-md' : 'border-foreground/10 bg-card text-foreground/70'
    }`}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
    {children}
  </span>
);

const PillButton = ({ children, onClick, light = false, type = 'button' }: { children: ReactNode; onClick?: () => void; light?: boolean; type?: 'button' | 'submit' }) => (
  <button
    type={type}
    onClick={onClick}
    className={`group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[0.98rem] font-medium transition-colors ${
      light ? 'bg-white text-foreground hover:bg-white/90' : 'bg-foreground text-background hover:bg-foreground/85'
    }`}
  >
    {children}
    <span
      className={`flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${
        light ? 'bg-foreground text-white' : 'bg-white text-foreground'
      }`}
    >
      <ArrowUpRight className="h-[1.1rem] w-[1.1rem]" />
    </span>
  </button>
);

const SectionTitle = ({ chip, children, dark = false }: { chip: string; children: ReactNode; dark?: boolean }) => (
  <div>
    <Chip dark={dark}>{chip}</Chip>
    <h2 className={`mt-6 text-[2.6rem] sm:text-6xl lg:text-[4.5rem] ${dark ? 'text-white' : ''}`}>{children}</h2>
  </div>
);

/* Words light up as the paragraph scrolls through the viewport */
const Word = ({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) => {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <span className="mr-[0.25em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
};

const ScrollText = ({ text, className }: { text: string; className?: string }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
};

/* ---------- Page ---------- */

const Index = () => {
  const { toast } = useToast();
  const years = new Date().getFullYear() - FOUNDED;

  const emptyForm = { name: '', phone: '', product: '', message: '' };
  const [formData, setFormData] = useState(emptyForm);
  const [activeFilter, setActiveFilter] = useState<Category>('all');

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroImgY = useTransform(heroProgress, [0, 1], ['0%', '18%']);

  /* No backend: the request goes to DEKORI's WhatsApp, already written, so no lead is lost. */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const source = adSource();
    const text = [
      'Përshëndetje DEKORI, dua një ofertë.',
      `Emri: ${formData.name}`,
      `Telefoni: ${formData.phone}`,
      `Më intereson: ${formData.product}`,
      `Detaje: ${formData.message}`,
      source && `(Burimi: ${source})`,
    ]
      .filter(Boolean)
      .join('\n');
    trackLead(formData.product);
    window.open(whatsappLink(text), '_blank', 'noopener');
    toast({
      title: 'Po hapet WhatsApp',
      description: 'Shtypni “Dërgo” në WhatsApp. Nëse nuk hapet, na telefononi në +383 49 257 164.',
    });
    setFormData(emptyForm);
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const filteredProjects = activeFilter === 'all' ? projects : projects.filter((p) => p.cat === activeFilter);


  return (
    <div className="overflow-x-clip">
      {/* HERO */}
      <section id="home" className="p-3 sm:p-5">
        <div ref={heroRef} className="relative isolate h-[92svh] min-h-[640px] max-h-[1000px] overflow-hidden rounded-[2rem] bg-charcoal">
          <motion.div style={{ y: heroImgY }} className="absolute inset-x-0 -top-[20%] bottom-0 -z-10">
            <motion.img
              src={heroVilla}
              alt="Vilë moderne me dritare panoramike të montuara nga DEKORI"
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
          </motion.div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/25 to-black/30" />

          <div className="flex h-full flex-col justify-end p-5 pb-6 sm:p-10 lg:p-14">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-8"
              >
                <Chip dark>Që nga {FOUNDED} · {CITY}</Chip>
                <h1 className="mt-6 text-[3.1rem] leading-[0.95] text-white sm:text-7xl lg:text-[7rem]">
                  Dritare që <span className="serif">e ndryshojnë</span> shtëpinë.
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-4"
              >
                <p className="max-w-sm text-[1.05rem] leading-relaxed text-white/75">
                  Nga {CITY}, prodhojmë dhe montojmë dritare dhe dyer PVC me profile Salamander, si dhe rolete alumini, në gjithë Kosovën.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <PillButton light onClick={() => scrollToId('#contact')}>Merr ofertë falas</PillButton>
                  <button onClick={() => scrollToId('#projects')} className="text-[0.98rem] font-medium text-white underline decoration-white/40 underline-offset-[6px] hover:decoration-white">
                    Shiko projektet
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Proof row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-6 text-white"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {['AK', 'FB', 'DG', 'AH'].map((i) => (
                    <span key={i} className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-black/30 bg-white text-[0.7rem] font-semibold text-foreground">
                      {i}
                    </span>
                  ))}
                </div>
                <div className="text-sm leading-tight">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="h-3.5 w-3.5 fill-accent text-accent" />)}
                  </div>
                  <span className="text-white/70">5000+ klientë të kënaqur</span>
                </div>
              </div>
              <div className="hidden h-8 w-px bg-white/15 sm:block" />
              <span className="text-sm text-white/70">Garanci deri 10 vjet</span>
              <div className="hidden h-8 w-px bg-white/15 sm:block" />
              <span className="text-sm text-white/70">Ofertë brenda 24 orëve</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="shell py-20 md:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Chip>Rreth DEKORI</Chip>
            <ScrollText
              className="mt-8 text-[1.85rem] font-medium leading-[1.15] tracking-[-0.03em] sm:text-[2.4rem] lg:text-[2.75rem]"
              text={`Që nga viti ${FOUNDED}, prodhojmë dhe montojmë dritare, dyer dhe roletne që e bëjnë shtëpinë më të ngrohtë, më të qetë dhe më të sigurt.`}
            />
            <p className="mt-8 max-w-lg text-[1.05rem] leading-relaxed text-muted-foreground">
              Filluam si punëtori familjare. Sot kemi ekipin tonë për matje, prodhim dhe montim, kështu që përgjegjësia për rezultatin mbetet gjithmonë tek ne.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-8">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-lg font-semibold text-background">HH</span>
                <span>
                  <span className="serif block text-[1.7rem] leading-none">Halil Habimi</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Themelues dhe drejtor</span>
                </span>
              </div>
              <PillButton onClick={() => scrollToId('#contact')}>Na kontaktoni</PillButton>
            </div>
          </div>

          {/* Layered photo composition */}
          <Reveal className="lg:col-span-6">
            <div className="relative pb-16 pl-0 sm:pl-16">
              <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-secondary">
                <img src={project3} alt="Sallon me dritare panoramike nga DEKORI" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="absolute bottom-0 left-4 w-[46%] overflow-hidden rounded-3xl border-[6px] border-background shadow-[var(--shadow-elegant)] sm:left-0">
                <img src={houseC} alt="Shtëpi me dritare DEKORI, 2022" loading="lazy" className="aspect-square h-full w-full object-cover" />
              </div>
              <div className="absolute right-4 top-4 rounded-2xl bg-white/90 px-4 py-3 shadow-[var(--shadow-soft)] backdrop-blur-md">
                <span className="block text-xs text-muted-foreground">Prodhim dhe montim</span>
                <span className="block font-medium">100% nga ekipi ynë</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Stats bento */}
        <dl className="mt-20 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal>
            <div className="flex h-full min-h-[260px] flex-col justify-between rounded-3xl bg-charcoal p-7 text-white">
              <div className="flex items-center justify-between">
                <CalendarDays className="h-6 w-6 text-accent" strokeWidth={1.5} />
                <span className="text-xs text-white/50">{FOUNDED} — {new Date().getFullYear()}</span>
              </div>
              <div>
                <dd className="tabular whitespace-nowrap text-6xl font-medium tracking-[-0.05em]">
                  <Counter to={years} /> <span className="serif text-4xl">vite</span>
                </dd>
                <dt className="mt-2 text-white/60">përvojë në dritare dhe dyer</dt>
                <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-full origin-left rounded-full bg-accent" />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="relative isolate flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl bg-charcoal p-7 text-white">
              <img src={project1} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
              <div className="flex -space-x-2">
                {['AK', 'FB', 'DG', 'AH'].map((i) => (
                  <span key={i} className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-black/20 bg-white text-[0.7rem] font-semibold text-foreground">{i}</span>
                ))}
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-black/20 bg-accent text-foreground">
                  <Plus className="h-4 w-4" />
                </span>
              </div>
              <div>
                <dd className="tabular whitespace-nowrap text-6xl font-medium tracking-[-0.05em]"><Counter to={5000} suffix="+" /></dd>
                <dt className="mt-2 text-white/75">klientë të kënaqur në Kosovë</dt>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="flex h-full min-h-[260px] flex-col justify-between rounded-3xl bg-card p-7">
              <div className="flex items-center justify-between">
                <Home className="h-6 w-6 text-accent" strokeWidth={1.5} />
                <span className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">Shtëpi · Vila · Biznese</span>
              </div>
              <div>
                <dd className="tabular whitespace-nowrap text-6xl font-medium tracking-[-0.05em]"><Counter to={850} suffix="+" /></dd>
                <dt className="mt-2 text-muted-foreground">projekte të përfunduara</dt>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="flex h-full min-h-[260px] flex-col justify-between rounded-3xl bg-card p-7">
              <div className="flex items-center justify-between">
                <ShieldCheck className="h-6 w-6 text-accent" strokeWidth={1.5} />
                <span className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">Deri në</span>
              </div>
              <div>
                <dd className="tabular whitespace-nowrap text-6xl font-medium tracking-[-0.05em]">
                  <Counter to={10} /> <span className="serif text-4xl">vjet</span>
                </dd>
                <dt className="mt-2 text-muted-foreground">garanci, e shënuar në kontratë</dt>
              </div>
            </div>
          </Reveal>
        </dl>
      </section>

      {/* PRODUCTS BENTO */}
      <section id="products" className="shell py-16 md:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionTitle chip="Produktet">
              Gama jonë <span className="serif">e plotë</span>
            </SectionTitle>
            <p className="max-w-sm text-[1.05rem] leading-relaxed text-muted-foreground">
              Çdo produkt prodhohet sipas matjes, në ngjyrën dhe përfundimin që zgjidhni ju.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid auto-rows-[340px] gap-3 md:auto-rows-[300px] md:grid-cols-4">
          {products.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className={p.span}>
              <button
                onClick={() => scrollToId('#contact')}
                className="group relative block h-full w-full overflow-hidden rounded-3xl bg-charcoal text-left"
              >
                <img src={p.image} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-foreground backdrop-blur transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-7">
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur-md">{t}</span>
                    ))}
                  </div>
                  <h3 className="text-3xl md:text-[2.1rem]">{p.title}</h3>
                  <p className="mt-1.5 max-w-sm text-[0.95rem] text-white/70">{p.desc}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHY DEKORI BENTO */}
      <section className="shell py-16 md:py-24">
        <Reveal>
          <SectionTitle chip="Pse DEKORI">
            Cilësi që <span className="serif">ndihet</span> çdo ditë
          </SectionTitle>
        </Reveal>

        <div className="mt-12 grid gap-3 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <div className="relative isolate flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl bg-charcoal p-7 text-white md:p-9">
              <img src={heroWindowsDoors} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 to-black/10" />
              <Layers className="h-7 w-7 text-accent" strokeWidth={1.5} />
              <div>
                <div className="text-5xl font-medium tracking-[-0.05em] md:text-7xl">Salamander <span className="serif">Brügmann</span></div>
                <p className="mt-2 text-sm text-white/60">Profile gjermane për dritare dhe dyer PVC</p>
                <p className="mt-5 max-w-md text-[1.05rem] text-white/80">Izolim i mirë termik dhe akustik, profile që nuk zverdhen dhe mekanizma që zgjasin vite.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="flex h-full min-h-[340px] flex-col justify-between rounded-3xl bg-card p-7 md:p-9">
              <ShieldCheck className="h-7 w-7 text-accent" strokeWidth={1.5} />
              <div>
                <div className="text-6xl font-medium tracking-[-0.05em] md:text-7xl">10 <span className="serif text-5xl">vjet</span></div>
                <p className="mt-4 text-muted-foreground">Garanci deri në 10 vjet, e shënuar në kontratë.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="flex h-full min-h-[300px] flex-col justify-between rounded-3xl bg-accent p-7 text-foreground md:p-9">
              <Timer className="h-7 w-7" strokeWidth={1.5} />
              <div>
                <div className="text-6xl font-medium tracking-[-0.05em] md:text-7xl">24<span className="serif text-5xl">h</span></div>
                <p className="mt-4 text-foreground/75">Ofertë e detajuar pas matjes falas në vend.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="md:col-span-2">
            <div className="flex h-full min-h-[300px] flex-col justify-between gap-8 rounded-3xl bg-card p-7 md:p-9">
              <div className="flex items-start justify-between gap-6">
                <Ruler className="h-7 w-7 shrink-0 text-accent" strokeWidth={1.5} />
                <p className="max-w-xs text-right text-muted-foreground">Një partner nga zgjedhja e profilit deri te servisi pas viteve.</p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {services.map((s) => (
                  <li key={s} className="rounded-full border border-foreground/10 px-4 py-2 text-[0.95rem] transition-colors hover:border-foreground hover:bg-foreground hover:text-background">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="px-3 py-10 sm:px-5 md:py-16">
        <div className="rounded-[2rem] bg-charcoal py-20 text-white md:py-28">
          <div className="shell grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <SectionTitle chip="Procesi" dark>
                  Nga matja te <span className="serif">çelësi në dorë</span>
                </SectionTitle>
                <p className="mt-6 max-w-sm text-[1.05rem] leading-relaxed text-white/60">
                  Pesë hapa të qartë, me një person kontakti nga fillimi deri në fund.
                </p>
                <div className="mt-9">
                  <PillButton light onClick={() => scrollToId('#contact')}>Rezervo matjen falas</PillButton>
                </div>
              </div>
            </div>

            <ol className="lg:col-span-7">
              {process.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.05}>
                  <li className={`group grid grid-cols-[4rem_1fr] gap-4 border-t border-white/10 py-8 sm:grid-cols-[6rem_1fr] ${i === process.length - 1 ? 'border-b' : ''}`}>
                    <span className="tabular text-4xl font-medium tracking-[-0.05em] text-white/25 transition-colors group-hover:text-accent sm:text-5xl">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="text-2xl md:text-3xl">{step.title}</h3>
                      <p className="mt-2 max-w-md text-white/60">{step.desc}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="shell py-16 md:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionTitle chip="Projektet">
              Punë <span className="serif">të montuara</span>
            </SectionTitle>
            <div role="tablist" aria-label="Filtro projektet" className="flex flex-wrap gap-2">
              {(Object.keys(filterLabels) as Category[]).map((k) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={activeFilter === k}
                  onClick={() => setActiveFilter(k)}
                  className={`rounded-full px-5 py-2.5 text-[0.92rem] transition-colors ${
                    activeFilter === k ? 'bg-foreground text-background' : 'bg-card text-foreground/70 hover:text-foreground'
                  }`}
                >
                  {filterLabels[k]}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <motion.div layout className="mt-12 grid gap-3 sm:grid-cols-2 lg:auto-rows-[320px] lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p, i) => {
              const featured = activeFilter === 'all' && i === 0;
              return (
                <motion.figure
                  key={p.title + p.year}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative aspect-[4/3] overflow-hidden rounded-3xl bg-secondary lg:aspect-auto ${featured ? 'lg:col-span-2 lg:row-span-2' : ''}`}
                >
                  <img src={p.img} alt={`${p.title}: ${p.tag}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                  <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl bg-white/90 px-4 py-3 backdrop-blur-md">
                    <span className="min-w-0">
                      <span className="block font-medium leading-tight">{p.title}</span>
                      <span className="block truncate text-sm text-muted-foreground">{p.tag} · {p.year}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:rotate-45" />
                  </figcaption>
                </motion.figure>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* FAQ */}
      <section id="faq" className="shell py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionTitle chip="Pyetje">
              Pyetje <span className="serif">të shpeshta</span>
            </SectionTitle>
            <p className="mt-6 max-w-sm text-[1.05rem] leading-relaxed text-muted-foreground">
              Nuk e gjeni përgjigjen? Na telefononi në{' '}
              <a href="tel:+38349257164" className="tabular font-medium text-foreground underline underline-offset-4">+383 49 257 164</a>.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-2">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`} className="rounded-2xl border-none bg-card px-6">
                  <AccordionTrigger className="py-5 text-left text-[1.1rem] font-medium hover:no-underline">{f.q}</AccordionTrigger>
                  <AccordionContent className="pb-6 text-[1rem] leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-3 pb-3 pt-10 sm:px-5 sm:pb-5 md:pt-16">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-charcoal">
          <img src={heroWindowsDoors} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-black/65" />

          <div className="shell grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:items-center">
            <Reveal className="text-white lg:col-span-6">
              <Chip dark>Kontakti</Chip>
              <h2 className="mt-6 text-[2.8rem] text-white sm:text-6xl lg:text-[5rem]">
                Le ta <span className="serif">ndërtojmë</span> së bashku.
              </h2>
              <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-white/70">
                Na tregoni çfarë keni në plan. Ju kthejmë përgjigje brenda 24 orëve dhe caktojmë matjen falas.
              </p>
              <ul className="mt-10 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Phone, label: 'Telefon', value: '+383 49 257 164', href: 'tel:+38349257164' },
                  { icon: Phone, label: 'Telefon', value: '+383 44 257 164', href: 'tel:+38344257164' },
                  { icon: Mail, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
                  { icon: MapPin, label: 'Adresa', value: CITY, href: 'https://www.google.com/maps/search/?api=1&query=Fush%C3%AB+Kosov%C3%AB' },
                ].map((c) => {
                  const inner = (
                    <>
                      <c.icon className="h-5 w-5 shrink-0 text-accent" strokeWidth={1.75} />
                      <span>
                        <span className="block text-xs text-white/50">{c.label}</span>
                        <span className="tabular block break-all">{c.value}</span>
                      </span>
                    </>
                  );
                  const cls = 'flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3.5 backdrop-blur-md transition-colors';
                  return (
                    <li key={c.value} className="min-w-0">
                      {c.href ? <a href={c.href} className={`${cls} hover:bg-white/20`}>{inner}</a> : <div className={cls}>{inner}</div>}
                    </li>
                  );
                })}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <form onSubmit={handleSubmit} className="rounded-3xl bg-background p-6 sm:p-9">
                <h3 className="text-2xl">Merr ofertë falas</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">Përgjigjemi brenda 24 orëve, në ditë pune.</p>
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name">Emri</Label>
                    <Input id="name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} required className="mt-2 h-12 rounded-xl border-none bg-card" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Telefoni</Label>
                    <Input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+383 4X XXX XXX" value={formData.phone} onChange={handleChange} required className="tabular mt-2 h-12 rounded-xl border-none bg-card" />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="product">Çfarë ju intereson?</Label>
                    <select
                      id="product"
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      required
                      className="mt-2 flex h-12 w-full rounded-xl bg-card px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="" disabled>Zgjidhni</option>
                      {['Dritare PVC', 'Dritare alumini', 'Dyer hyrëse', 'Dyer druri', 'Roletne alumini', 'Servis ose riparim', 'Tjetër'].map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="message">Përshkruani projektin</Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="P.sh. 6 dritare dhe 1 derë hyrëse për shtëpi në Prishtinë"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="mt-2 rounded-xl border-none bg-card"
                    />
                  </div>
                </div>
                <div className="mt-7">
                  <PillButton type="submit">Dërgo kërkesën</PillButton>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
