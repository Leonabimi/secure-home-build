import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const Footer = () => {
  return (
    <footer className="relative bg-charcoal text-charcoal-foreground overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,hsl(var(--primary)/0.15),transparent_50%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Newsletter */}
        <div className="glass rounded-3xl p-8 md:p-12 mb-16 border-white/10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-3xl md:text-4xl font-semibold mb-2">
                Qëndroni të <span className="text-gradient-gold">informuar</span>
              </h3>
              <p className="text-white/60">Oferta ekskluzive, projekte të reja dhe këshilla nga ekspertët tanë.</p>
            </div>
            <form className="flex gap-3">
              <Input
                type="email"
                placeholder="Email adresa juaj"
                className="bg-white/5 border-white/10 text-white placeholder:text-white/40 h-12 rounded-full px-5"
              />
              <Button variant="cta" size="lg" className="rounded-full shrink-0">
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-5">
              <div className="w-10 h-10 bg-[image:var(--gradient-gold)] rounded-xl shadow-[var(--shadow-gold)]" />
              <span className="text-2xl font-display font-bold">
                DEKO<span className="text-gradient-gold">RI</span>
              </span>
            </div>
            <p className="text-white/60 mb-6 max-w-md leading-relaxed">
              Prodhues premium i dritareve, dyerve dhe roletnave të aluminit. Udhëhequr nga Halil Habimi,
              duke shërbyer me ekselencë që nga viti 2005.
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-white/70 hover:text-primary transition-colors">
                <MapPin className="w-4 h-4 text-primary" /> <span>Kosovë</span>
              </div>
              <a href="tel:+38349257164" className="flex items-center gap-3 text-white/70 hover:text-primary transition-colors">
                <Phone className="w-4 h-4 text-primary" /> <span>+383 49 257 164 / +383 44 257 164</span>
              </a>
              <a href="mailto:info@dekori.com" className="flex items-center gap-3 text-white/70 hover:text-primary transition-colors">
                <Mail className="w-4 h-4 text-primary" /> <span>abimileon.com</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-5 text-white">Navigimi</h4>
            <ul className="space-y-3 text-sm">
              {[
                { href: '#home', label: 'Ballina' },
                { href: '#services', label: 'Shërbimet' },
                { href: '#projects', label: 'Projektet' },
                { href: '#about', label: 'Rreth Nesh' },
                { href: '#contact', label: 'Kontakti' },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-white/60 hover:text-primary transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-5 text-white">Shërbimet</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>Dritare PVC & Alumin</li>
              <li>Dyer Hyrëse & Druri</li>
              <li>Roletne Alumini</li>
              <li>Sisteme Xhami</li>
              <li>Riparime & Mirëmbajtje</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} DEKORI. Të gjitha të drejtat e rezervuara.
          </p>
          <div className="flex space-x-3">
            {[Facebook, Instagram, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/60 hover:text-primary hover:border-primary/40 transition-all"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
