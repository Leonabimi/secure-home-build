import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary via-primary/90 to-primary/70 rounded-xl shadow-lg"></div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">DEKORI</span>
            </div>
            <p className="text-muted-foreground mb-4 max-w-md">
              Prodhues profesional i dritareve plastike, dyerve plastike e të drurit, dhe roletnave të aluminit. Udhëhequr nga Halil Habimi, duke shërbyer me ekselencë që nga 2005.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Kosovë</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" />
                <span>+383 49 257 164 / +383 44 257 164</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 text-primary" />
                <span>abimileon.com</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Lidhje të Shpejta</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: '#home', label: 'Ballina' },
                { href: '#products', label: 'Produktet' },
                { href: '#services', label: 'Shërbimet' },
                { href: '#about', label: 'Rreth Nesh' },
                { href: '#contact', label: 'Kontakti' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Produktet & Shërbimet</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Dritare Plastike</li>
              <li>Dyer Plastike</li>
              <li>Dyer Druri</li>
              <li>Roletne Alumini</li>
              <li>Riparime</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © 2025 DEKORI. Të gjitha të drejtat e rezervuara.
          </p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
